import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createStudent, getStudent, updateStudent, Student } from '../../services/student'
import { Input } from '../../components/ui'

const sections = ['Personal', 'Guardian', 'Academic', 'Transport', 'Hostel', 'Documents']

const StudentForm: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState<any>({
    first_name: '',
    last_name: '',
    dob: '',
    gender: '',
    blood_group: '',
    email: '',
    phone: '',
    address: '',
    guardian_name: '',
    guardian_relation: '',
    guardian_phone: '',
    class_id: '',
    admission_no: '',
    roll_no: '',
    admission_date: '',
    transport_route: '',
    hostel_name: '',
    hostel_room: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [active, setActive] = useState(0)
  const [classes, setClasses] = useState<any[]>([])

  useEffect(() => {
    fetchClasses()

    if (id) {
      setLoading(true)
      getStudent(Number(id))
        .then((data) => setStudent(data))
        .catch((err) => setError('Unable to load student'))
        .finally(() => setLoading(false))
    }
  }, [id])

  const fetchClasses = async () => {
    try {
      const res: any = await (await import('../../services/api')).default.get('/classes')
      setClasses(res.data || [])
    } catch (err) {
      setClasses([])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (id) {
        await updateStudent(Number(id), student)
      } else {
        await createStudent(student)
      }
      navigate('/students')
    } catch (err) {
      setError('Save failed')
    }
  }

  const renderSection = () => {
    switch (sections[active]) {
      case 'Personal':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">First name</label>
              <Input value={student.first_name} onChange={(e) => setStudent({ ...student, first_name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Last name</label>
              <Input value={student.last_name} onChange={(e) => setStudent({ ...student, last_name: e.target.value })} />
            </div>

            <div>
              <label className="block text-sm mb-1">DOB</label>
              <Input type="date" value={student.dob} onChange={(e) => setStudent({ ...student, dob: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Gender</label>
              <select className="w-full p-2 border rounded" value={student.gender} onChange={(e) => setStudent({ ...student, gender: e.target.value })}>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Blood group</label>
              <Input value={student.blood_group} onChange={(e) => setStudent({ ...student, blood_group: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <Input value={student.email} onChange={(e) => setStudent({ ...student, email: e.target.value })} />
            </div>

            <div>
              <label className="block text-sm mb-1">Phone</label>
              <Input value={student.phone} onChange={(e) => setStudent({ ...student, phone: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm mb-1">Address</label>
              <textarea value={student.address} onChange={(e) => setStudent({ ...student, address: e.target.value })} className="w-full p-2 border rounded" />
            </div>
          </div>
        )

      case 'Guardian':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Guardian name</label>
              <Input value={student.guardian_name} onChange={(e) => setStudent({ ...student, guardian_name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Relation</label>
              <Input value={student.guardian_relation} onChange={(e) => setStudent({ ...student, guardian_relation: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Guardian phone</label>
              <Input value={student.guardian_phone} onChange={(e) => setStudent({ ...student, guardian_phone: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm mb-1">Address</label>
              <textarea value={student.guardian_address} onChange={(e) => setStudent({ ...student, guardian_address: e.target.value })} className="w-full p-2 border rounded" />
            </div>
          </div>
        )

      case 'Academic':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Class</label>
              <select className="w-full p-2 border rounded text-sm" value={student.class_id} onChange={(e) => setStudent({ ...student, class_id: e.target.value })}>
                <option value="">Select Class</option>
                {classes.map((c) => (
                  <option value={c.id} key={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Admission No</label>
              <Input value={student.admission_no} onChange={(e) => setStudent({ ...student, admission_no: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Roll No</label>
              <Input value={student.roll_no} onChange={(e) => setStudent({ ...student, roll_no: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Admission date</label>
              <Input type="date" value={student.admission_date} onChange={(e) => setStudent({ ...student, admission_date: e.target.value })} />
            </div>
          </div>
        )

      case 'Transport':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Route</label>
              <Input value={student.transport_route} onChange={(e) => setStudent({ ...student, transport_route: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Vehicle</label>
              <Input value={student.transport_vehicle} onChange={(e) => setStudent({ ...student, transport_vehicle: e.target.value })} />
            </div>
          </div>
        )

      case 'Hostel':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Hostel</label>
              <Input value={student.hostel_name} onChange={(e) => setStudent({ ...student, hostel_name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Room</label>
              <Input value={student.hostel_room} onChange={(e) => setStudent({ ...student, hostel_room: e.target.value })} />
            </div>
          </div>
        )

      case 'Documents':
        return (
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm mb-1">Photo</label>
              <input type="file" className="w-full" onChange={(e) => setStudent({ ...student, photo: e.target.files?.[0] })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Documents</label>
              <input type="file" multiple className="w-full" onChange={(e) => setStudent({ ...student, documents: e.target.files })} />
            </div>
          </div>
        )
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit' : 'New'} Student</h1>
      {error && <div className="text-red-600 mb-3">{error}</div>}

      <div className="bg-white p-4 rounded shadow">
        <div className="mb-4 border-b">
          <nav className="flex gap-3 -mb-px">
            {sections.map((s, i) => (
              <button key={s} onClick={() => setActive(i)} className={`px-3 py-2 text-sm ${active === i ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-600'}`}>
                {s}
              </button>
            ))}
          </nav>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">{renderSection()}</div>

          <div className="flex gap-2">
            <button className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
            <button type="button" onClick={() => navigate('/students')} className="px-3 py-1 border rounded">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StudentForm
