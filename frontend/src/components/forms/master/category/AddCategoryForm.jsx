import React from 'react';
import { Text, Form, SelectStatusBox, useFormik, SaveButton, addCategory, useDispatch, useNavigate, addUpdateHandler, toggleAddModal, toggleBool, useTranslation, categoryValidationSchema as validationSchema } from './Import';

const AddCategoryForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: '',
      status: 'ACTIVE'
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(addCategory({ values })).then(res => {
        addUpdateHandler({
          res,
          dispatch,
          toggleModal: toggleAddModal,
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
      <SaveButton type="submit" label={t('Save')} />
    </Form>
  );
};

export default AddCategoryForm;
