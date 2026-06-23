import { useFormik } from "formik";
import * as Yup from "yup";
import { useSelector, useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { signUp } from "../../redux/authSlice";
import "./form.css";
import { BASE_URL } from "../../utils/urls";
import axios from "axios";
const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const formik = useFormik({
    initialValues: {
      name: "",

      email: "",
      password: "",
      cpassword: "",
      role: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .matches(/^[A-Za-z ]+$/, "Only letters allowed")
        .required("Name required"),

      email: Yup.string().email("Invalid email").required("Email is required"),

      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),

      cpassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
      role: Yup.string()
        .oneOf(["user", "admin"], "Select a valid role")
        .required("Role is required"),
    }),
    onSubmit: async (values) => {
      try {
        if (user) {
          Swal.fire({
            title: "Already logged in",
            text: "User is already logged in.",
            icon: "error",
          });
          return;
        }

        const response = await axios.post(`${BASE_URL}/auth/signup`, values);
       


        dispatch(signUp(response.data));

        formik.resetForm();

        Swal.fire({
          title: "Success",
          text: "Signup Successful",
          icon: "success",
          confirmButtonText: "Go To Sign In",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/signin");
          }
        });
      } catch (error) {
        console.log(error);

        Swal.fire({
          title: "Signup Failed",
          text: error.response?.data?.message || "Something went wrong",
          icon: "error",
        });
      }
    },
  });
  return (
    <div className="form-wrap">
      <form onSubmit={formik.handleSubmit}>
        {/* Name */}
        <input
          type="text"
          placeholder="Enter your name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.name && formik.errors.name && (
          <p className="errors">{formik.errors.name}</p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && (
          <p className="errors">{formik.errors.email}</p>
        )}

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="errors">{formik.errors.password}</p>
        )}

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm password"
          name="cpassword"
          value={formik.values.cpassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.cpassword && formik.errors.cpassword && (
          <p className="errors">{formik.errors.cpassword}</p>
        )}
        <select
          name="role"
          value={formik.values.role}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="">Select Role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {formik.touched.role && formik.errors.role && (
          <p className="errors">{formik.errors.role}</p>
        )}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
export default Signup;
