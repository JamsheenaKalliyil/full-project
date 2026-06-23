import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { signIn } from "../../redux/authSlice";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./form.css";
import { BASE_URL } from "../../utils/urls";
import axios from "axios";
const Signin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

 // const registeredUser = useSelector((state) => state.auth.user);
 
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

      password: Yup.string()
        .required("Password is required"),
    }),

    onSubmit: async(values) => {
      try {
       
        const response = await axios.post(`${BASE_URL}/auth/signin`, values);
        
        localStorage.setItem('token',response.data.token);
     
        dispatch(signIn(response.data));
        const role = response.data.user?.role;
        localStorage.setItem('role',role)
        
         

        Swal.fire({
          title: "Success",
          text: "Login Successful",
          icon: "success",
        }).then(() => {
          if(role=='user'){
          navigate("/");
          }else if(role=='admin'){
            navigate('/admin')
          }
        });
      
      
      } catch (error) {
        console.log(error)
        Swal.fire({
          title: "Login Failed",
          text: "Invalid email or password",
          icon: "error",
        });
        return;
      }
      
    },
  });

  return (
    <div className="form-wrap">
      <form onSubmit={formik.handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && (
          <p className="errors">{formik.errors.email}</p>
        )}

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="errors">{formik.errors.password}</p>
        )}

        <button type="submit">Sign In</button>

      </form>
    </div>
  );
};

export default Signin;