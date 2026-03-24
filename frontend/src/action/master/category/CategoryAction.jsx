import React from 'react';
import { ActionEdit, ActionDelete, toggleUpdateModal, deleteCategory, deleteHandler, useDispatch } from './Import';

const CategoryAction = (props) => {
  const dispatch = useDispatch();
  
  const handleEdit = () => {
    dispatch(toggleUpdateModal({ id: props?.data?.id }));
  };

  const handleDelete = () => {
    deleteHandler(props?.data?.id, () => dispatch(deleteCategory(props?.data?.id)));
  };

  return (
    <div className="d-flex gap-2">
      <ActionEdit onClick={handleEdit} />
      <ActionDelete onClick={handleDelete} />
    </div>
  );
};

export default CategoryAction;
