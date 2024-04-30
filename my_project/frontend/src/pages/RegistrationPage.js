// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './css/RegistrationPage.css'; // Ensure your CSS path is correct

// function RegistrationPage() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     phone: ''
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prevForm => ({
//       ...prevForm,
//       [name]: value
//     }));
//   };

//   const validateForm = () => {
//     const errors = [];
//     if (!form.name.trim()) errors.push("Name is required");
//     if (!form.email.includes('@')) errors.push("Email must be valid");
//     if (form.password.length < 8) errors.push("Password must be at least 8 characters long");
//     if (form.phone.length < 10) errors.push("Phone number must be at least 10 digits long");
//     return errors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const formErrors = validateForm();
//     if (formErrors.length > 0) {
//       alert(formErrors.join("\n"));
//     } else {
//       console.log('Registration data:', form);
//       navigate('/home'); // Navigate to Home Page on successful registration
//     }
//   };

//   return (
//     <div className="registration-container">
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="name">Name:</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             className="input-focus"
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="email">Email:</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             className="input-focus"
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="password">Password:</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             className="input-focus"
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="phone">Phone:</label>
//           <input
//             type="tel"
//             id="phone"
//             name="phone"
//             value={form.phone}
//             onChange={handleChange}
//             required
//             className="input-focus"
//           />
//         </div>
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default RegistrationPage;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './css/RegistrationPage.css'; // Ensure your CSS path is correct

function RegistrationPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    phone_number: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({
      ...prevForm,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      username: form.username,
      email: form.email,
      password: form.password,
      phone_number: form.phone_number,
      registration_date: new Date().toISOString() // Assuming registration date is set automatically
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/users/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      navigate('/home'); // Navigate to Home Page on successful registration
    } catch (error) {
      console.error('Error registering user:', error);
      alert('Error registering user. Please try again.');
    }
  };

  return (
    <div className="registration-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            className="input-focus"
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="input-focus"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="input-focus"
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone_number">Phone:</label>
          <input
            type="tel"
            id="phone_number"
            name="phone_number"
            value={form.phone_number}
            onChange={handleChange}
            required
            className="input-focus"
          />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationPage;
