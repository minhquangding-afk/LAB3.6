import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const CreateEmployee = () => {
    const navigate = useNavigate();
    const [departments, setDepartments] = useState([]);
    
    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        salary: '',
        gender: 'Male',
        birthdate: '',
        depId: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        axios.get('http://localhost:9999/departments')
             .then(res => setDepartments(res.data))
             .catch(err => console.error("Lỗi lấy phòng ban", err));
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";
        if (!formData.firstName.trim()) newErrors.firstName = "First Name is required";
        if (!formData.salary || Number(formData.salary) <= 0) newErrors.salary = "Salary must be a positive number greater than 0";
        if (!formData.depId) newErrors.depId = "Department must be selected";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; 
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return; 

        const newEmployee = {
            // id: Date.now().toString(),
            empName: {
                firstName: formData.firstName,
                lastName: formData.lastName
            },
            empSalary: Number(formData.salary),
            empGender: formData.gender,
            empBirthdate: formData.birthdate,
            depId: Number(formData.depId),
            supervisorId: null,
            dependents: [] 
        };

        try {
            await axios.post('http://localhost:9999/employees', newEmployee);
            alert("Tạo nhân viên thành công!");
            navigate('/'); 
        } catch (error) {
            alert("Lỗi khi kết nối Server!");
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center' }}>Create New Employee</h2>
            
            <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
                
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>Last Name (*)</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
                    {errors.lastName && <span style={{ color: 'red', fontSize: '13px' }}>{errors.lastName}</span>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>First Name (*)</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
                    {errors.firstName && <span style={{ color: 'red', fontSize: '13px' }}>{errors.firstName}</span>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>Salary (VND) (*)</label>
                    <input type="number" name="salary" value={formData.salary} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
                    {errors.salary && <span style={{ color: 'red', fontSize: '13px' }}>{errors.salary}</span>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} style={{ width: '100%', padding: '5px' }}>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>Birthdate</label>
                    <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>Department (*)</label>
                    <select name="depId" value={formData.depId} onChange={handleChange} style={{ width: '100%', padding: '5px' }}>
                        <option value="">-- Select Department --</option>
                        {departments.map(d => (
                            <option key={d.id} value={d.id}>{d.depName}</option>
                        ))}
                    </select>
                    {errors.depId && <span style={{ color: 'red', fontSize: '13px' }}>{errors.depId}</span>}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button type="submit" style={{ width: '48%', padding: '8px', cursor: 'pointer' }}>Save</button>
                    <Link to="/" style={{ width: '48%' }}>
                        <button type="button" style={{ width: '100%', padding: '8px', cursor: 'pointer' }}>Cancel</button>
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default CreateEmployee;