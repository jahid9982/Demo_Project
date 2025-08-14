import React from 'react';
import { Link } from 'react-router';

const Register = () => {
    return (
        <div>

            <div className='flex justify-center my-20' >
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">First Name</label>
                            <input type="text" className="input" name='firstName' placeholder="First Name" />
                            <label className="label">Last Name</label>
                            <input type="text" className="input" name='lastName' placeholder="Last Name" />
                            <label className="label">Phone NO </label>
                            <input type="number" className="input" name='phone' placeholder="Phone no" />
                            <label className="label">Email</label>
                            <input type="email" className="input" name='email' placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input" name='password' placeholder="Password" />
                            <label className="label">RePassword</label>
                            <input type="password" className="input" name='repassword' placeholder="RePassword" />
                            <div className='flex justify-between items-center'>
                                <Link to={'/login'} className="link link-hover">Alradey have an account?  please Loggin</Link>

                            </div>
                            <button className="btn btn-neutral mt-4">Register</button>
                        </fieldset>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;