import { useReducer, useCallback, useMemo } from 'react';

const initialState = {
  search: '',
  page: 1,
  limit: 10,
  sortBy: '',
  sortOrder: 'asc',
  filters: {},
  selectedIds: [],
};

function tableReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, search: action.payload, page: 1 };
    case 'SET_PAGE':
      return { ...state, page: action.payload };
    case 'SET_LIMIT':
      return { ...state, limit: action.payload, page: 1 };
    case 'SET_SORT': {
      const isSame = state.sortBy === action.payload;
      return {
        ...state,
        sortBy: action.payload,
        sortOrder: isSame && state.sortOrder === 'asc' ? 'desc' : 'asc',
      };
    }
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
        page: 1,
      };
    case 'TOGGLE_SELECT': {
      const exists = state.selectedIds.includes(action.payload);
      return {
        ...state,
        selectedIds: exists
          ? state.selectedIds.filter((id) => id !== action.payload)
          : [...state.selectedIds, action.payload],
      };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function useTableState(defaultSortBy = 'id', defaultSortOrder = 'asc') {
  const [state, dispatch] = useReducer(tableReducer, {
    ...initialState,
    sortBy: defaultSortBy,
    sortOrder: defaultSortOrder,
  });

  const setSearch = useCallback((query) => {
    dispatch({ type: 'SET_SEARCH', payload: query });
  }, []);

  const setPage = useCallback((page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  }, []);

  const setLimit = useCallback((limit) => {
    dispatch({ type: 'SET_LIMIT', payload: limit });
  }, []);

  const toggleSort = useCallback((columnKey) => {
    dispatch({ type: 'SET_SORT', payload: columnKey });
  }, []);

  const setFilter = useCallback((key, value) => {
    dispatch({ type: 'SET_FILTER', payload: { key, value } });
  }, []);

  const toggleSelect = useCallback((id) => {
    dispatch({ type: 'TOGGLE_SELECT', payload: id });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const queryParams = useMemo(
    () => ({
      page: state.page,
      limit: state.limit,
      search: state.search,
      sortBy: state.sortBy,
      sortOrder: state.sortOrder,
      ...state.filters,
    }),
    [state]
  );

  return {
    state,
    setSearch,
    setPage,
    setLimit,
    toggleSort,
    setFilter,
    toggleSelect,
    reset,
    queryParams,
  };
}
