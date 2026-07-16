import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workons, setWorkons] = useState([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDepts, setSelectedDepts] = useState([]);

    const fetchData = async () => {
        try {
            const [empRes, deptRes, projRes, workRes] = await Promise.all([
                axios.get('http://localhost:9999/employees'),
                axios.get('http://localhost:9999/departments'),
                axios.get('http://localhost:9999/projects'),
                axios.get('http://localhost:9999/workons')
            ]);
            setEmployees(empRes.data);
            setDepartments(deptRes.data);
            setProjects(projRes.data);
            setWorkons(workRes.data);
        } catch (error) {
            console.error("Lỗi API", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCheckboxChange = (deptId) => {
        setSelectedDepts(prev => 
            prev.includes(deptId) ? prev.filter(id => id !== deptId) : [...prev, deptId]
        );
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa nhân viên này không?")) {
            try {
                await axios.delete(`http://localhost:9999/employees/${id}`);
                fetchData();
            } catch (error) {
                alert("Lỗi khi xóa nhân viên!");
            }
        }
    };

    const getProjectInfo = (empId) => {
        const empWorks = workons.filter(w => Number(w.empId) === Number(empId));
        if (empWorks.length === 0) return "Has not participated in any project";
        
        const projStrings = empWorks.map(w => {
            const p = projects.find(proj => Number(proj.id) === Number(w.proId));
            return `${p ? p.proName : 'Unknown'} (${w.workHours} hours)`;
        });
        return projStrings.join('; ');
    };

    let displayedEmployees = [...employees];

    if (searchTerm) {
        displayedEmployees = displayedEmployees.filter(emp => 
            emp.empName.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.empName.lastName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (selectedDepts.length > 0) {
        displayedEmployees = displayedEmployees.filter(emp => selectedDepts.includes(Number(emp.depId)));
    }

    displayedEmployees.sort((a, b) => b.empSalary - a.empSalary);

    return (
        <div style={{ padding: '20px' }}>
            <h2 style={{ textAlign: 'center' }}>EMPLOYEE MANAGEMENT SYSTEM</h2>
            
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                {/* CỘT TRÁI: CHECKBOX */}
                <div style={{ width: '200px' }}>
                    <h4>Departments</h4>
                    {departments.map(d => (
                        <div key={d.id} style={{ marginBottom: '8px' }}>
                            <input 
                                type="checkbox" 
                                id={`dept-${d.id}`}
                                onChange={() => handleCheckboxChange(Number(d.id))}
                            />
                            <label htmlFor={`dept-${d.id}`} style={{ marginLeft: '5px' }}>
                                {d.depName}
                            </label>
                        </div>
                    ))}
                </div>

                {/* CỘT PHẢI: TÌM KIẾM & BẢNG */}
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <input 
                            type="text" 
                            placeholder="Tìm kiếm nhân viên theo họ tên..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ width: '300px', padding: '5px' }}
                        />
                        <Link to="/employee/create">
                            <button style={{ padding: '5px 15px', cursor: 'pointer' }}>Create Employee</button>
                        </Link>
                    </div>

                    <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ backgroundColor: '#f0f0f0' }}>
                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Salary</th>
                                <th>Gender</th>
                                <th>Department</th>
                                <th>Dependents</th>
                                <th>Projects (Total Hours)</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedEmployees.map(emp => {
                                const dept = departments.find(d => Number(d.id) === Number(emp.depId));
                                const dependentsCount = (emp.dependents || []).length;
                                
                                return (
                                    <tr key={emp.id}>
                                        <td>{emp.id}</td>
                                        <td>{`${emp.empName.lastName} ${emp.empName.firstName}`}</td>
                                        <td>{emp.empSalary.toLocaleString('vi-VN')} VND</td>
                                        <td>{emp.empGender}</td>
                                        <td>{dept ? dept.depName : 'N/A'}</td>
                                        <td>{dependentsCount} người</td>
                                        <td>{getProjectInfo(emp.id)}</td>
                                        <td>
                                            <button disabled style={{ marginRight: '5px' }}>Detail</button>
                                            <button onClick={() => handleDelete(emp.id)} style={{ cursor: 'pointer', color: 'red' }}>Delete</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Home;