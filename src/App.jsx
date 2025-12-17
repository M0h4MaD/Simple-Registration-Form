import { useRef } from "react";

export default function App() {
  const passwordRef = useRef(null);
  const passwordConfirmationRef = useRef(null);

  const handlePasswordVal = () => {
    const password = passwordRef.current.value;

    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
      passwordRef.current.setCustomValidity(
        "Password must be at least 8 characters long and contain at least one letter and one number"
      );
    } else {
      passwordRef.current.setCustomValidity("");
    }

    if (passwordRef.current.value !== passwordConfirmationRef.current.value) {
      passwordConfirmationRef.current.setCustomValidity(
        "Passwords do not match"
      );
    } else {
      passwordConfirmationRef.current.setCustomValidity("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const { password, confirmPassword, ...safeData } = data;
    console.log(safeData);
  };

  return (
    <>
      <section className="relative h-dvh bg-gradient-to-br from-slate-800 to-red-900 overflow-y-hidden">
        <div
          className="absolute size-44 rounded-full -top-20 -left-20 
                   bg-gradient-to-br from-red-900/80 to-slate-800/40 shadow-lg "
        ></div>

        <div className="flex flex-col justify-center items-center">
          <h1 className="text-4xl text-slate-100 font-semibold pt-4">
            Registration Form
          </h1>
          <p className="text-slate-300 mb-2 pt-4 text-center">
            Create your account in seconds
          </p>
          <div className="backdrop-blur-3xl border border-white/10 bg-red-50/5 p-4 rounded-xl shadow-2xl ">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 p-6 min-w-[23rem]"
            >
              <div className="flex flex-col ">
                <label
                  htmlFor="username"
                  className="text-slate-100 py-1 font-semibold"
                >
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  minLength={6}
                  maxLength={48}
                  required
                  placeholder="John Doe"
                  className="px-2  py-1 rounded-md outline-none focus:outline-pink-800 bg-slate-100/10 
                  text-slate-100 border border-pink-100 "
                />
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="email"
                  className="text-slate-100 py-1 font-semibold"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="john@example.com"
                  className="px-2  py-1 rounded-md outline-none focus:outline-pink-800 bg-slate-100/10 
                  text-slate-100 border border-pink-100 "
                />
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="password"
                  className="text-slate-100 py-1 font-semibold"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  minLength={8}
                  ref={passwordRef}
                  onChange={handlePasswordVal}
                  required
                  placeholder="********"
                  className="px-2  py-1 rounded-md outline-none focus:outline-pink-800 bg-slate-100/10 
                  text-slate-100 border border-pink-100 "
                />
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="confirmPassword"
                  className="text-slate-100 py-1 font-semibold"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  id="confirmPassword"
                  ref={passwordConfirmationRef}
                  onChange={handlePasswordVal}
                  required
                  placeholder="********"
                  className="px-2  py-1 rounded-md outline-none focus:outline-pink-800 bg-slate-100/10 
                  text-slate-100 border border-pink-100 "
                />
              </div>
              <button
                type="submit"
                className="bg-slate-100/90 p-2 text-red-900 font-semibold rounded-md hover:-translate-y-0.5 hover:bg-black/10 hover:text-white active:scale-95 transition-all duration-300"
              >
                Register
              </button>
            </form>
          </div>
          <div className="p-2 text-center text-slate-50 text-sm">
            <p>By registering, you agree to our Terms & Privacy Policy</p>
          </div>
        </div>
      </section>
    </>
  );
}
