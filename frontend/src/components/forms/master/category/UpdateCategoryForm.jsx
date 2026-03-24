import React, { useEffect } from 'react';
import { Text, Form, SelectStatusBox, useFormik, SaveButton, updateCategory, useDispatch, useNavigate, addUpdateHandler, toggleUpdateModal, toggleBool, useTranslation, categoryValidationSchema as validationSchema } from './Import';

const UpdateCategoryForm = ({ initialData }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: initialData?.name || '',
      status: initialData?.status || 'ACTIVE'
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      dispatch(updateCategory({ id: initialData?.id, values })).then(res => {
        addUpdateHandler({
          res,
          dispatch,
          toggleModal: toggleUpdateModal,
          toggleBool: toggleBool,
          navigate
        });
      });
    }
  });

  return (
    <Form onSubmit={formik.handleSubmit}>
      <Text 
        label={t('Category Name')} 
        name="name" 
        value={formik.values.name} 
        onChange={formik.handleChange} 
        error={formik.errors.name} 
        touched={formik.touched.name} 
      />
      <SelectStatusBox 
        label={t('Status')} 
        name="status" 
        value={formik.values.status} 
        onChange={formik.handleChange} 
        error={formik.errors.status} 
        touched={formik.touched.status} 
      />
      <SaveButton type="submit" label={t('Update')} />
    </Form>
  );
};

export default UpdateCategoryForm;
