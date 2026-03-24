import React from 'react';
import { Modal, AddCategoryForm, useSelector, useDispatch, toggleAddModal, useTranslation } from './Import';

const AddCategory = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const show = useSelector((state) => state.global.addModal);

  const handleClose = () => {
    dispatch(toggleAddModal());
  };

  return (
    <Modal 
      show={show} 
      handleClose={handleClose} 
      header={t('Add Category')} 
      FormPage={AddCategoryForm} 
    />
  );
};

export default AddCategory;
