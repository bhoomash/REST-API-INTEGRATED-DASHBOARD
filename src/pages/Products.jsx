import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { PageHeader } from '../components/common/PageHeader';
import { Table } from '../components/data/Table';
import { Pagination } from '../components/data/Pagination';
import { Search } from '../components/data/Search';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { productApi } from '../services/api';
import { formatCurrency } from '../utils/formatters';
import { FiPlus, FiEdit2, FiTrash2, FiStar, FiFilter, FiBox, FiDollarSign, FiTag } from 'react-icons/fi';

export const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Sorting
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [pagination, setPagination] = useState({ totalPages: 1, totalItems: 0 });

  // Modals
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productApi.getAll({
        page,
        limit,
        search,
        category: categoryFilter,
        status: statusFilter,
        sortBy,
        sortOrder,
      });
      setProducts(res.data);
      setPagination(res.pagination);
    } catch (err) {
      console.error('Failed to fetch products', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, categoryFilter, statusFilter, sortBy, sortOrder]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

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
    setSelectedProduct(null);
    reset({
      name: '',
      category: 'Hardware',
      price: '',
      stock: '',
      sku: '',
      status: 'In Stock',
    });
    setIsFormModalOpen(true);
  }, [reset]);

  const handleOpenEdit = useCallback((product) => {
    setSelectedProduct(product);
    setValue('name', product.name);
    setValue('category', product.category);
    setValue('price', product.price);
    setValue('stock', product.stock);
    setValue('sku', product.sku);
    setValue('status', product.status);
    setIsFormModalOpen(true);
  }, [setValue]);

  const handleOpenDelete = useCallback((product) => {
    setSelectedProduct(product);
    setIsConfirmOpen(true);
  }, []);

  const handleSaveProduct = useCallback(async (data) => {
    setActionLoading(true);
    const payload = {
      ...data,
      price: parseFloat(data.price),
      stock: parseInt(data.stock, 10),
    };
    try {
      if (selectedProduct) {
        await productApi.update(selectedProduct.id, payload);
        toast.success(`Product ${data.name} updated successfully.`);
      } else {
        await productApi.create(payload);
        toast.success(`Product ${data.name} added successfully.`);
      }
      setIsFormModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  }, [selectedProduct, fetchProducts]);

  const handleDeleteProduct = useCallback(async () => {
    if (!selectedProduct) return;
    setActionLoading(true);
    try {
      await productApi.delete(selectedProduct.id);
      toast.success(`Product ${selectedProduct.name} deleted.`);
      setIsConfirmOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  }, [selectedProduct, fetchProducts]);

  const columns = useMemo(
    () => [
      {
        key: 'name',
        title: 'Product',
        sortable: true,
        render: (_, row) => (
          <div className="flex items-center gap-3">
            <img
              src={row.image}
              alt={row.name}
              className="h-10 w-10 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
            />
            <div>
              <p className="font-extrabold text-slate-900">{row.name}</p>
              <p className="text-[11px] font-mono text-slate-500 font-semibold">{row.sku}</p>
            </div>
          </div>
        ),
      },
      {
        key: 'category',
        title: 'Category',
        sortable: true,
        render: (val) => <span className="font-semibold text-slate-900">{val}</span>,
      },
      {
        key: 'price',
        title: 'Price',
        sortable: true,
        render: (val) => <span className="font-extrabold text-slate-900">{formatCurrency(val)}</span>,
      },
      {
        key: 'rating',
        title: 'Rating',
        sortable: true,
        render: (val) => (
          <div className="flex items-center gap-1 text-amber-500 font-bold">
            <FiStar className="fill-amber-400 h-3.5 w-3.5" />
            <span>{val}</span>
          </div>
        ),
      },
      {
        key: 'stock',
        title: 'Stock Quantity',
        sortable: true,
        render: (val) => <span className="font-mono font-semibold text-slate-900">{val} units</span>,
      },
      {
        key: 'status',
        title: 'Status',
        sortable: true,
        render: (val) => (
          <Badge variant={val === 'In Stock' ? 'success' : val === 'Low Stock' ? 'warning' : 'danger'}>
            {val}
          </Badge>
        ),
      },
      {
        key: 'actions',
        title: 'Actions',
        render: (_, row) => (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Edit Product"
            >
              <FiEdit2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleOpenDelete(row)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Delete Product"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        ),
      },
    ],
    [handleOpenEdit, handleOpenDelete]
  );


  return (
    <div className="bg-white">
      <PageHeader
        title="Product Inventory"
        description="Monitor hardware, software licenses, IoT sensors, and enterprise assets."
        action={
          <Button variant="primary" icon={FiPlus} onClick={handleOpenAdd}>
            Add Product
          </Button>
        }
      />

      {/* Filter Bar */}
      <div className="mb-6 p-4 bg-white border border-slate-300 rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Search
          placeholder="Search product name, SKU..."
          onSearch={(val) => {
            setSearch(val);
            setPage(1);
          }}
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <FiFilter className="text-slate-600 h-4 w-4" />
            <span className="text-xs text-slate-700 font-extrabold">Category & Status:</span>
          </div>

          <Select
            options={['All', 'Hardware', 'Networking', 'Furniture', 'Accessories', 'Servers', 'Security', 'IoT']}
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="w-36 py-1.5 font-bold text-xs"
          />

          <Select
            options={['All', 'In Stock', 'Low Stock', 'Out of Stock']}
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="w-36 py-1.5 font-bold text-xs"
          />
        </div>
      </div>

      {/* Main Product Table */}
      <Table
        columns={columns}
        data={products}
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

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={selectedProduct ? 'Edit Inventory Item' : 'Add Inventory Product'}
      >
        <form onSubmit={handleSubmit(handleSaveProduct)} className="space-y-4">
          <Input
            label="Product Name"
            icon={FiBox}
            placeholder="Enterprise Cloud Gateway"
            error={errors.name?.message}
            required
            {...register('name', { required: 'Product name is required' })}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="SKU Code"
              icon={FiTag}
              placeholder="ECG-9000-X"
              error={errors.sku?.message}
              required
              {...register('sku', { required: 'SKU is required' })}
            />
            <Select
              label="Category"
              options={['Hardware', 'Networking', 'Furniture', 'Accessories', 'Servers', 'Security', 'IoT']}
              {...register('category')}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Price ($)"
              type="number"
              step="0.01"
              icon={FiDollarSign}
              placeholder="299.99"
              error={errors.price?.message}
              required
              {...register('price', { required: 'Price is required' })}
            />
            <Input
              label="Stock Quantity"
              type="number"
              placeholder="50"
              error={errors.stock?.message}
              required
              {...register('stock', { required: 'Stock count is required' })}
            />
          </div>

          <Select
            label="Availability Status"
            options={['In Stock', 'Low Stock', 'Out of Stock']}
            {...register('status')}
          />

          <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsFormModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" loading={actionLoading}>
              {selectedProduct ? 'Update Product' : 'Add Product'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Confirm Delete */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDeleteProduct}
        title="Delete Product"
        message={`Are you sure you want to delete "${selectedProduct?.name}"?`}
        loading={actionLoading}
      />
    </div>
  );
};

export default Products;
