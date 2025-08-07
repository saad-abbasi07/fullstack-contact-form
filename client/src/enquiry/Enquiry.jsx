import React, { useState, useEffect } from 'react';
import Form from '../form/Form.jsx';
import TableRecord from '../table/TableRecord.jsx';
import axios from 'axios';

export default function Enquiry() {
  const [recordList, setRecordList] = useState([]);

  const loadRecords = () => {
    axios.get("http://localhost:7000/website/records")
      .then((res) => {
        setRecordList(res.data);
      })
      .catch((err) => {
        console.error("Error fetching records:", err);
      });
  };

  useEffect(() => {
    loadRecords();
  }, []);

  return (
    <div>
      <h1 className='text-[40px] font-bold text-center'>User Information</h1>
      <div className="grid grid-cols-[30%_auto]">
        <div className="bg-gray-500 p-4">
          <h2 className='text-[20px] font-bold'>Form Data</h2>
          {/* form import */}
          <Form loadRecords={loadRecords} />
        </div>
        <div className='ml-2'>
          <h2 className='text-[25px] font-bold text-center mb-2'>Record List</h2>
          {/* table import */}
          <TableRecord recordList={recordList} />
        </div>
      </div>
    </div>
  );
}
