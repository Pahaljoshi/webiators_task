import * as Yup from 'yup';

export const categoryValidationSchema = Yup.object().shape({
  name: Yup.string().required('Category Name is required'),
  status: Yup.string().required('Status is required')
});
