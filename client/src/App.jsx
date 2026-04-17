import React from 'react'
import Sidebar from './components/main/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AllDepartments from './pages/AllDepartments'
import LogisticsRegions from './pages/Logistics/LogisticsRegions'
import LogisticsOptions from './pages/Logistics/LogisticsOptions'
import LogisticsBlocks from './pages/Logistics/LogisticsBlocks'
import LogisticsTasks from './pages/Logistics/LogisticsTasks'

const App = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-light-bg dark:bg-dark-bg">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-2 lg:p-4">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/all-departments" element={<AllDepartments />} />
                    
                    {/* Logistics Flow Routes */}
                    <Route path="/logistics" element={<LogisticsRegions />} />
                    <Route path="/logistics/:regionId" element={<LogisticsOptions />} />
                    <Route path="/logistics/:regionId/:optionId" element={<LogisticsBlocks />} />
                    <Route path="/logistics/:regionId/:optionId/:zoneId" element={<LogisticsTasks />} />
                </Routes>
            </main>
        </div>
    )
}

export default App