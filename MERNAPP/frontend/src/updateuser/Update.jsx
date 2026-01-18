import React, { useEffect, useState } from 'react'
import "./update.css"
import { Link, useNavigate, useParams } from "react-router"
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateUser = () => {
    const users = {
        name: "",
        email: "",
        address: "",
    };

    const [user, setUser] = useState(users);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        axios
            .get(`http://localhost:8000/api/user/${id}`)
            .then((response) => {
                setUser(response.data);
            })
            .catch((error) => {
                console.log(error);
            })
    }, [id])

    const inputHandler = (e) => {
        const { name, value } = e.target

        setUser({ ...user, [name]: value });
    }

    const submitForm = async (e) => {
        e.preventDefault();

        await axios.put(`http://localhost:8000/api/update/user/${id}`, user)
            .then((response) => {
                toast.success(response.data.message, { position: "top-right" });
                navigate("/");
            })
            .catch((err) => {
                console.log(err);
            })
    }

    return (
        <>
            <div className="addUser">

                <Link to='/' type="button" className="btn btn-secondary">
                    <i className="fa-solid fa-backward"></i>Back
                </Link>

                <h3>Update User</h3>
                <form className="addUserForm" onSubmit={submitForm}>
                    <div className="inputGroup">

                        <label htmlFor="name">Name:</label>
                        <input value={user.name} type="text" onChange={inputHandler} name="name" id="name" autoComplete='off' placeholder='Enter your name' />

                    </div>

                    <div className="inputGroup">

                        <label htmlFor="email">E-mail:</label>
                        <input value={user.email} type="text" onChange={inputHandler} name="email" id="email" autoComplete='off' placeholder='Enter your Email' />

                    </div>

                    <div className="inputGroup">

                        <label htmlFor="address">Address:</label>
                        <input value={user.address} type="text" onChange={inputHandler} name="address" id="address" autoComplete='off' placeholder='Enter your Address' />

                    </div>

                    <div className="inputGroup">
                        <button type="submit" className='btn btn-primary'>
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default UpdateUser