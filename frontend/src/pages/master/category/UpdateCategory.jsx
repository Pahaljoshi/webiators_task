import React from 'react';
import { Modal, UpdateCategoryForm, useSelector, useDispatch, toggleUpdateModal, useTranslation } from './Import';

const UpdateCategory = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { updateModal, updateId } = useSelector((state) => state.global);

  const handleClose = () => {
    dispatch(toggleUpdateModal({ id: null }));
  };

  return (
    <Modal 
      show={updateModal} 
      handleClose={handleClose} 
      header={t('Update Category')} 
      FormPage={() => <UpdateCategoryForm initialData={{ id: updateId }} />} 
    />
  );
};

export default UpdateCategory;
