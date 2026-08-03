import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { PageHeader } from '../components/common/PageHeader';
import { Table } from '../components/data/Table';
import { Pagination } from '../components/data/Pagination';
import { Search } from '../components/data/Search';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Avatar } from '../components/common/Avatar';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { userApi } from '../services/api';
import { formatDate } from '../utils/formatters';
import { FiUserPlus, FiEdit2, FiTrash2, FiEye, FiFilter, FiMail, FiPhone, FiUser } from 'react-icons/fi';

export const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter, Sort, Pagination State
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('createdDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [pagination, setPagination] = useState({ totalPages: 1, totalItems: 0 });

  // Modals & Active Selected Users
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await userApi.getAll({
        page,
        limit,
        search,
        role: roleFilter,
        status: statusFilter,
        sortBy,
        sortOrder,
      });
      setUsers(res.data);
      setPagination(res.pagination);
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, roleFilter, statusFilter, sortBy, sortOrder]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSort = useCallback((columnKey) => {
    setSortBy((prevSortBy) => {
      if (prevSortBy === columnKey) {
        setSortOrder((prevOrder) => (prevOrder === 'asc' ? 'desc' : 'asc'));
        return columnKey;
      }
      setSortOrder('asc');
      return columnKey;
    });
  }, []);

  const handleOpenAdd = useCallback(() => {
    setSelectedUser(null);
    reset({
      name: '',
      email: '',
      phone: '',
      role: 'Viewer',
      status: 'Active',
    });
    setIsFormModalOpen(true);
  }, [reset]);

  const handleOpenEdit = useCallback((user) => {
    setSelectedUser(user);
    setValue('name', user.name);
    setValue('email', user.email);
    setValue('phone', user.phone);
    setValue('role', user.role);
    setValue('status', user.status);
    setIsFormModalOpen(true);
  }, [setValue]);

  const handleOpenView = useCallback((user) => {
    setSelectedUser(user);
    setIsDetailModalOpen(true);
  }, []);

  const handleOpenDelete = useCallback((user) => {
    setSelectedUser(user);
    setIsConfirmOpen(true);
  }, []);

  const handleSaveUser = useCallback(async (data) => {
    setActionLoading(true);
    try {
      if (selectedUser) {
        await userApi.update(selectedUser.id, data);
        toast.success(`User ${data.name} updated successfully.`);
      } else {
        await userApi.create(data);
        toast.success(`User ${data.name} created successfully.`);
      }
      setIsFormModalOpen(false);
      fetchUsers();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  }, [selectedUser, fetchUsers]);

  const handleDeleteUser = useCallback(async () => {
    if (!selectedUser) return;
    setActionLoading(true);
    try {
      await userApi.delete(selectedUser.id);
      toast.success(`User ${selectedUser.name} deleted.`);
      setIsConfirmOpen(false);
      fetchUsers();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  }, [selectedUser, fetchUsers]);

  const columns = useMemo(
    () => [
      {
        key: 'name',
        title: 'User',
        sortable: true,
        render: (_, row) => (
          <div className="flex items-center gap-3">
            <Avatar src={row.avatar} name={row.name} size="md" />
            <div>
              <p className="font-extrabold text-slate-900">{row.name}</p>
              <p className="text-[11px] text-slate-500 font-medium">{row.email}</p>
            </div>
          </div>
        ),
      },
      {
        key: 'phone',
        title: 'Phone',
        render: (val) => <span className="font-mono text-[11px] text-slate-700 font-semibold">{val || 'N/A'}</span>,
      },
      {
        key: 'role',
        title: 'Role',
        sortable: true,
        render: (val) => (
          <Badge variant={val === 'Admin' ? 'info' : val === 'Editor' ? 'warning' : 'neutral'}>
            {val}
          </Badge>
        ),
      },
      {
        key: 'status',
        title: 'Status',
        sortable: true,
        render: (val) => (
          <Badge variant={val === 'Active' ? 'success' : 'danger'}>
            {val}
          </Badge>
        ),
      },
      {
        key: 'createdDate',
        title: 'Created Date',
        sortable: true,
        render: (val) => formatDate(val),
      },
      {
        key: 'actions',
        title: 'Actions',
        render: (_, row) => (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleOpenView(row)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="View Details"
            >
              <FiEye className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Edit User"
            >
              <FiEdit2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleOpenDelete(row)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Delete User"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        ),
      },
    ],
    [handleOpenView, handleOpenEdit, handleOpenDelete]
  );


  return (
    <div className="bg-white">
      <PageHeader
        title="User Management"
        description="Manage system administrators, editors, and viewer permissions."
        action={
          <Button variant="primary" icon={FiUserPlus} onClick={handleOpenAdd}>
            Add New User
          </Button>
        }
      />

      {/* Filter & Search Bar Card */}
      <div className="mb-6 p-4 bg-white border border-slate-300 rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Search
          placeholder="Search by name, email, phone..."
          onSearch={(val) => {
            setSearch(val);
            setPage(1);
          }}
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <FiFilter className="text-slate-600 h-4 w-4" />
            <span className="text-xs text-slate-700 font-extrabold">Filters:</span>
          </div>

          <Select
            options={['All', 'Admin', 'Editor', 'Viewer']}
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            className="w-32 py-1.5 font-bold text-xs"
          />

          <Select
            options={['All', 'Active', 'Inactive']}
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="w-32 py-1.5 font-bold text-xs"
          />
        </div>
      </div>

      {/* Main Users Table */}
      <Table
        columns={columns}
        data={users}
        loading={loading}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
      />

      {/* Pagination Footer */}
      <Pagination
        currentPage={page}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        itemsPerPage={limit}
        onPageChange={(p) => setPage(p)}
        onLimitChange={(l) => {
          setLimit(l);
          setPage(1);
        }}
      />

      {/* Create / Edit User Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={selectedUser ? 'Edit User Profile' : 'Create New User Account'}
      >
        <form onSubmit={handleSubmit(handleSaveUser)} className="space-y-4">
          <Input
            label="Full Name"
            icon={FiUser}
            placeholder="John Doe"
            error={errors.name?.message}
            required
            {...register('name', { required: 'Name is required' })}
          />

          <Input
            label="Email Address"
            type="email"
            icon={FiMail}
            placeholder="user@acme.corp"
            error={errors.email?.message}
            required
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
            })}
          />

          <Input
            label="Phone Number"
            icon={FiPhone}
            placeholder="+1 (555) 000-0000"
            error={errors.phone?.message}
            {...register('phone')}
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Role"
              options={['Admin', 'Editor', 'Viewer']}
              {...register('role')}
            />
            <Select
              label="Status"
              options={['Active', 'Inactive']}
              {...register('status')}
            />
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsFormModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" loading={actionLoading}>
              {selectedUser ? 'Save Changes' : 'Create User'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* View User Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="User Account Details"
        maxWidth="max-w-md"
      >
        {selectedUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <Avatar src={selectedUser.avatar} name={selectedUser.name} size="lg" />
              <div>
                <h4 className="font-extrabold text-slate-900">{selectedUser.name}</h4>
                <p className="text-xs text-slate-500 font-medium">{selectedUser.email}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant={selectedUser.role === 'Admin' ? 'info' : 'neutral'}>{selectedUser.role}</Badge>
                  <Badge variant={selectedUser.status === 'Active' ? 'success' : 'danger'}>{selectedUser.status}</Badge>
                </div>
              </div>
            </div>

            <div className="text-xs space-y-2 pt-2">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">User ID</span>
                <span className="font-mono font-bold text-slate-900">{selectedUser.id}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Phone</span>
                <span className="text-slate-900 font-semibold">{selectedUser.phone || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Created Date</span>
                <span className="text-slate-900 font-semibold">{formatDate(selectedUser.createdDate)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 font-medium">Last Active</span>
                <span className="text-slate-900 font-semibold">{selectedUser.lastActive || 'N/A'}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button variant="primary" onClick={() => setIsDetailModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDeleteUser}
        title="Delete User"
        message={`Are you sure you want to permanently delete user "${selectedUser?.name}"? This action cannot be undone.`}
        loading={actionLoading}
      />
    </div>
  );
};

export default Users;
