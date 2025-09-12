import React, { useState } from 'react' 


import PageTitle from '../components/Typography/PageTitle'
import SectionTitle from '../components/Typography/SectionTitle'
import { Input, Label, Select} from '@windmill/react-ui'


function Forms() {
  const [selectedPortofolio, setSelectedPortofolio] = useState("")
  const [programList, setProgramList] = useState([])
  const [selectedProgram, setSelectedProgram] = useState("")

  const handlePortofolioChange = (e) => {
  const value = e.target.value
  setSelectedPortofolio(value)

  if (value === "infra") {
    setProgramList([
      "OSP",
      "OSP Granular",
      "PT 2",
      "WIFI",
      "Feeder Branching",
      "HEM",
      "QE Akses Project",
      "Node B",
      "Relok Utilitas",
      "Migrasi",
      "Project SPBU",
      "Node B OLO",
      "FTM",
      "Konstruksi Eksternal",
    ])
  } else if (value === "software") {
    setProgramList([
      "IOAN",
      "MS SPBU",
      "Service Node",
      "QE Recovery",
      "Relok Alpro",
      "QE Akses",
      "QE OLO",
      "MS Eksternal",
      "MS Anper",
    ])
  } else if (value === "jaringan") {
    setProgramList([
      "Provisioning",
      "Provisioning HSI",
      "Provisioning EBIS",
      "Provisioning WIBS",
      "Provisioning Eksternal",
    ])
  } else if (value === "keamanan") {
      setProgramList([
        "SDI",
        "Inventory Solution",
        "Survey & Due Diligence",
        "Training & Certification",
        "NW Surveilance Solution",
        "Warehouse Service",
      ])
      } else {
      setProgramList([])
    }
  }

  return (

    <>
      <PageTitle>Project Management</PageTitle>
     
      <SectionTitle>Form Input</SectionTitle>

      <div className="px-4 py-3 mb-8 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <Label>
          Pid Proactive
          <Input className="mt-1" placeholder="Jane Doe" />
        </Label>

        <Label className="mt-4">
          WBS Elements
          <Input className="mt-1" placeholder="Jane Doe" />
        </Label>

       <Label className="mt-4">
          Detail Lokasi Project
          <Input className="mt-1" placeholder="Jane Doe" />
        </Label>

          {/* Dropdown Portofolio */}
      <Label className="mt-4">
        <span>Portofolio</span>
        <Select
          className="mt-1"
          value={selectedPortofolio}
          onChange={handlePortofolioChange}
        >
          <option value="">Pilih Portofolio</option>
          <option value="infra">Construction</option>
          <option value="software">Manage Service</option>
          <option value="jaringan">Provisioning</option>
          <option value="keamanan">Solution</option>
        </Select>
      </Label>

      {/* Dropdown Program */}
      <Label className="mt-4">
        <span>Program</span>
        <Select
          className="mt-1"
          value={selectedProgram}
          onChange={(e) => setSelectedProgram(e.target.value)}
          disabled={programList.length === 0}
        >
          <option value="">Pilih Program</option>
          {programList.map((program, index) => (
            <option key={index} value={program}>
              {program}
            </option>
          ))}
        </Select>
        </Label>
         {/* Dropdown Eksekutor Project */}
      <Label className="mt-4">
        <span>Eksekutor Project</span>
        <Select
          className="mt-1"
        >
          <option value="">Pilih Eksekutor Project</option>
          <option value="TA">Swakelola</option>
          <option value="mitra">Kemitraan</option>
        </Select>
      </Label>
         <Label className="mt-4">
          Waspang
          <Input className="mt-1" placeholder="Jane Doe" />
        </Label>
        <Label className="mt-4 block">
  Waktu Pelaksanaan
</Label>
<div className="grid grid-cols-2 gap-4 mt-2">
  <div>
    <Label>
      <span>Tanggal Mulai</span>
      <Input type="date" className="mt-1" />
    </Label>
  </div>
  <div>
    <Label>
      <span>Tanggal Selesai</span>
      <Input type="date" className="mt-1" />
    </Label>
  </div>
</div>
      </div>
    </>
  )
}

export default Forms
