import React from 'react';
import { useNavigate } from 'react-router';

const ErrorElement = () => {
    const navigate = useNavigate()
    return (
        <div>
            <div className="flex flex-col items-center justify-center min-h-screen text-center bg-gray-100 p-6">
                <h1 className="text-6xl font-bold text-red-600">404</h1>
                <p className="text-xl text-gray-800 mt-4 mb-2">Page Not Found</p>
                <p className="text-gray-600 mb-6">Oops! The page you're looking for doesn't exist.</p>
                <button
                    onClick={() => navigate("/")}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Go Home
                </button>
            </div>
        </div>
    );
};

export default ErrorElement;