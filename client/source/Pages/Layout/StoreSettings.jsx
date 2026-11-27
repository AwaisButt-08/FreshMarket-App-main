import React from 'react'
import Navbar from '../../Components/Navbar'
import Settings from '../../Components/Layout/Settings.jsx'

const StoreSettings = () => {
    return (
        <div>
            <Navbar />
            <Settings 
             />
            {/* store={store}
            onSave={handleUpdateStore}
            onLogout={logout} */}
        </div>
    )
}

export default StoreSettings
