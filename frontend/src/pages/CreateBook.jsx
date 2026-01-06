import { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function CreateBook() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setpublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSaveBook = async () => {
    const data = {
      title,
      author,
      publishYear
    };
    try {
      setLoading(true);
      await axios.post("http://localhost:5555/books", data);
    } catch (error) {
      console.log(error);
      alert("An error happend. Please check console")
    } finally {
      setLoading(false);
      navigate("/");
    }
  }

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Create Book</h1>
      {loading ? <Spinner /> : ''}
      <div className='w-fit border-5 border-black rounded-xl  p-4 mx-auto'>
        <div className='my-4'>
          <label className="text-xl mr-4 text-gray-500">Title</label>
          <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} className="border-2 border-gray-500 px-4 py-2 w-full"/>
        </div>
        <div className='my-4'>
          <label className="text-xl mr-4 text-gray-500">Author</label>
          <input type="text" value={author} onChange={(e)=>setAuthor(e.target.value)} className="border-2 border-gray-500 px-4 py-2 w-full"/>
        </div>
        <div className='my-4'>
          <label className="text-xl mr-4 text-gray-500">publishYaer</label>
          <input type="text" value={publishYear} onChange={(e)=>setpublishYear(e.target.value)} className="border-2 border-gray-500 px-4 py-2 w-full"/>
        </div>

        <button classNAme="p-2 border-2 border-black bg-sky-300 m-8" onClick={handleSaveBook}>Save</button>

      </div>
    </div>
  )
}
