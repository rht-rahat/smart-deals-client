import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import Navbar from "../Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

const Register = () => {
  const { signInGoogle, createUser, updateUser } = use(AuthContext);
  const [toggle, setToggle] = useState(true);
  const navigate = useNavigate();

  const handleCreateUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const { email, password, ...userInfo } = Object.fromEntries(
      formData.entries(),
    );
    console.log(email, password, userInfo);

    createUser(email, password)
      .then((res) => {
        console.log(res.user);
        if (res.user) {
          const updateProfileData = {
            displayName: userInfo?.name,
            photoURL: userInfo?.photoURL,
          };
          // console.log(updateProfile);
          const newUser = {
            email,
            name: userInfo.name,
            image: userInfo.photoURL,
            lastSignInTime: res?.user?.metadata?.lastSignInTime,
            creationTime: res?.user?.metadata?.creationTime,
          };

          updateUser(updateProfileData)
            .then(() => console.log("successfully update profile"))
            .catch((error) => {
              console.log(error.message);
            });

          fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify(newUser),
          })
            .then((res) => res.json())
            .then((data) => {
              console.log("After Post User", data);
            });

          Swal.fire({
            title: "Successfully Create Account",
            icon: "success",
            draggable: true,
          });
          setTimeout(() => {
            navigate("/");
          }, 1000);
        }
        // console.log(res.user);
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
          // footer: '<a href="#">Why do I have this issue?</a>',
        });
      });
  };

  const handleGoogleSignUp = () => {
    signInGoogle()
      .then((result) => {
        console.log(result);
        setTimeout(() => {
          navigate("/");
          return result.reload()
        }, 1000);

        Swal.fire({
          position: "center",
          icon: "success",
          title: "Successfully Create Account",
          showConfirmButton: false,
          timer: 1500,
        });

        const newUser = {
          name: result?.user.displayName,
          email: result?.user.email,
          image: result?.user.photoURL,
          lastSignInTime: result?.user?.metadata?.lastSignInTime,
          creationTime: result?.user?.metadata?.creationTime,
        };

        fetch("http://localhost:3000/users", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after save data", data);
          });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
          // footer: '<a href="#">Why do I have this issue?</a>',
        });
      });
  };
  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center h-[80vh]">
        <div className="shadow-lg border-base-300 rounded-box w-sm  p-4">
          <form
            onSubmit={handleCreateUser}
            className="fieldset bg-transparent "
          >
            <div className="space-y-2 py-5">
              <legend className="text-center text-3xl font-semibold">
                Register Now
              </legend>

              <p className="text-center text-[16px]">
                Already have an account?{" "}
                <span className="text-gradient">
                  <Link to="/login">Login Now</Link>
                </span>
              </p>
            </div>

            <div className=" space-y-3">
              <label className="label text-sm text-[#001931]">Name</label>
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="Mariam Swarna"
              />

              <label className="label text-sm text-[#001931]">Email</label>
              <input
                type="email"
                name="email"
                className="input w-full"
                placeholder="smsowkothasan@gmail.com"
              />

              <label className="label text-sm text-[#001931]">Image-URL</label>
              <input
                type="text"
                name="photoURL"
                className="input w-full"
                placeholder="http://i.bb.com"
              />

              <label className="label text-sm text-[#001931]">Password</label>
              <div className="relative">
                <input
                  type={toggle ? "password" : "text"}
                  name="password"
                  className="input w-full"
                  placeholder="********"
                />
                <button
                  onClick={() => setToggle(!toggle)}
                  type="button"
                  className="absolute top-3 right-2"
                >
                  {toggle ? (
                    <IoEyeOutline size={18} />
                  ) : (
                    <IoEyeOffOutline size={18} />
                  )}
                </button>
              </div>
            </div>
            <p className="text-[#001931]/60">
              {" "}
              <Link to="/reset-password">Forget Password</Link>{" "}
            </p>

            <button className="btn btn-gradient mt-4 text-[16px] ">
              Sign In
            </button>
            <div className="divider">OR</div>
          </form>
          <button
            onClick={handleGoogleSignUp}
            class="btn bg-white text-black border-[#e5e5e5] w-full"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>
        </div>
      </div>
    </>
  );
};

export default Register;
