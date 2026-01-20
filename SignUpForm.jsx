import { useContext, useState } from "react";
import { Title } from "./src/App";
import backgroundImage from "./images/bg-intro-desktop.png";
import errorImage from "./images/icon-error.svg";

const SignUPForm = () => {
  const displayTitle = useContext(Title);

  const [firstName, setFirstName] = useState("");
  const [secondName, setSecondName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");

  const [firstNameErr, setFirstNameErr] = useState("");
  const [secondNameErr, setSecondNameErr] = useState("");
  const [addressErr, setAddressErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");

  const [img, setImg] = useState(false);

  const validateForm = (e) => {
    e.preventDefault();

    if (firstName !== "") {
      setFirstName("");
    } else {
      setImg(true);
      setFirstNameErr("First Name cannot be empty");
    }

    if (secondName !== "") {
      setSecondName("");
    } else {
      setImg(true);
      setSecondNameErr("Second Name cannot be empty");
    }

    if (emailAddress.includes("@gmail.com")) {
      setAddressErr("");
    } else {
      setImg(true);
      setAddressErr("Looks like this is not an email");
    }

    if (password !== "") {
      setPasswordErr("");
    } else {
      setImg(true);
      setPasswordErr("Password cannot be empty");
    }
  };

  return (
    <header
      className="min-h-screen w-screen text-white bg-no-repeat bg-cover
                 flex flex-col lg:flex-row items-center justify-center
                 px-6 lg:px-20 bg-[#EF7B45]"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
     
      <section className="max-w-md mb-10 lg:mb-0">
        <h2 className="font-bold text-3xl lg:text-4xl font-mono">
          {displayTitle}
        </h2>

        <p className="font-serif mt-6 tracking-wide leading-relaxed">
          See how experienced developers solve problems in real time.
          Watching scripted tutorials is great, but understanding how
          developers think is invaluable.
        </p>
      </section>

    
      <main className="lg:ml-auto">
        <section className="bg-white w-full max-w-[480px] rounded-xl shadow-lg">
          <div className="bg-[#454E9E] p-4 text-center font-bold tracking-wide
                          rounded-t-xl text-lg text-white">
            Try it free 7 days{" "}
            <span className="font-normal">then $20/mo thereafter</span>
          </div>

          <form className="p-6">
          
            <div className="relative">
              <input
                type="text"
                placeholder="First Name"
                className="border-2 border-amber-500 p-3 pr-10 w-full mb-4 rounded-lg text-black font-light font-serif"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              {img && firstNameErr && (
                <img
                  src={errorImage}
                  alt="error"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                />
              )}
            </div>
            <p className="text-red-600 text-sm">{firstNameErr}</p>

          
            <div className="relative">
              <input
                type="text"
                placeholder="Last Name"
                className="border-2 border-amber-500 p-3 pr-10 w-full mb-4 rounded-lg text-black font-light font-serif"
                value={secondName}
                onChange={(e) => setSecondName(e.target.value)}
              />
              {img && secondNameErr && (
                <img
                  src={errorImage}
                  alt="error"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                />
              )}
            </div>
            <p className="text-red-600 text-sm">{secondNameErr}</p>

         
            <div className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="border-2 border-amber-500 p-3 pr-10 w-full mb-4 rounded-lg text-black font-light font-serif"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
              />
              {img && addressErr && (
                <img
                  src={errorImage}
                  alt="error"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                />
              )}
            </div>
            <p className="text-red-600 text-sm">{addressErr}</p>

         
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="border-2 border-amber-500 p-3 pr-10 w-full mb-6 rounded-lg text-black font-light font-serif"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {img && passwordErr && (
                <img
                  src={errorImage}
                  alt="error"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                />
              )}
            </div>
            <p className="text-red-600 text-sm">{passwordErr}</p>

            <button
              type="submit"
              onClick={validateForm}
              className="bg-green-600 w-full text-white rounded-lg p-4
                         uppercase font-bold tracking-wide
                         shadow-md shadow-green-600/50 hover:bg-green-700
                         transition cursor-pointer"
            >
              Claim your free trial
            </button>

            <p className="text-center text-black text-sm mt-4">
              By clicking the button, you are agreeing to our{" "}
              <span className="text-red-600 font-bold cursor-pointer">
                Terms and Services
              </span>
            </p>
          </form>
        </section>
      </main>
    </header>
  );
};

export default SignUPForm;
