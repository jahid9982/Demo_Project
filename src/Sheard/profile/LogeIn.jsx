import React from 'react';
import { Link } from 'react-router';

const LogeIn = () => {
    return (
        <div>

            <div className='flex justify-center my-20' >
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" name='email' placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input" name='password' placeholder="Password" />
                            <div className='flex justify-between items-center'>
                                <a className="link link-hover">Forgot password?</a>
                                <Link to={'/register'} className="link link-hover">New to website?  please Register</Link>
                            </div>
                            <button className="btn btn-neutral mt-4">Login</button>
                        </fieldset>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogeIn;