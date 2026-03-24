import React, { useEffect, useState } from 'react';
import { RoutesMap, ListLayout, CategoryAction, useDispatch, useSelector, useNavigate, categoryList, parseLinkHeader, toggleFilter, toggleAddModal, SessionManager, useTranslation, AddCategory, UpdateCategory, CategoryFilter } from './Import';

const CategoryList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { data, headers } = useSelector(state => state.categoryList);
  const { refreshBool } = useSelector(state => state.global);

  const [pageable, setPageable] = useState({ 
    pageSize: 20, 
    currentPage: 0, 
    search: '', 
    totalRecord: null 
  });

  const columnDefs = [
    { headerName: t('No.'), valueGetter: "node.rowIndex + 1", width: 70 },
    { headerName: t('Category Name'), field: 'name' },
    { headerName: t('Status'), field: 'status' },
    { headerName: t('Action'), cellRenderer: CategoryAction }
  ];

  useEffect(() => {
    dispatch(categoryList({ 
      pageSize: pageable.pageSize, 
      pageNo: pageable.currentPage, 
      search: pageable.search 
    })).then((res) => {
      const parsedLinks = parseLinkHeader(res.payload?.headers);
      setPageable(prev => ({ 
        ...prev, 
        totalRecord: parsedLinks['x-total-count'] || 0 
      }));
    });
  }, [dispatch, pageable.pageSize, pageable.currentPage, pageable.search, refreshBool]);

  const handleAddClick = () => {
    dispatch(toggleAddModal());
  };

  return (
    <React.Fragment>
      <ListLayout 
        columnDefs={columnDefs} 
        rowData={data} 
        pageable={pageable}
        setPageable={setPageable}
        onAddClick={handleAddClick}
        title={t('Category List')}
      />
      <CategoryFilter />
      <AddCategory />
      <UpdateCategory />
    </React.Fragment>
  );
};

export default CategoryList;
