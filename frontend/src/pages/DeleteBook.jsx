import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import Spinner from "../components/Spinner";
import BackButton from '../components/BackButton';
import axios from 'axios';

export default function DeleteBook() {
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate("/");
  }
  const handleDeleteBook = async () => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5555/books/${id}`);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
      navigate("/");
    }
  }
  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Delete Book</h1>
      {loading ? <Spinner /> : ""}
      <div className='flex felx-col border-2 items-center  border-sky-400 rounded-xl w-fit p-8 mx-auto'>
        <h3 className='text-3xl bg-pink-400'>Are you sure you want to delete this book?</h3>
        <div className='flex gap-5 '>
          <button className='border-2 border-black text-blue-700 bg-amber-50 m-8 p-4' onClick={handleCancel}>Cancel</button>
          <button className='p-4 bg-red-600 text-white m-8 w-full'
            onClick={handleDeleteBook}>Yes, Delete it</button>
        </div>
      </div>
    </div>
  )
}
