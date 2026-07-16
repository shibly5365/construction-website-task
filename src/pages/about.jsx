import React from 'react'
import Navbar from '../components/layout/Navbar'

function About({ startAnimation, playPreloader }) {
    return (
        <div>
            <Navbar startAnimation={startAnimation} playPreloader={playPreloader} />
            
        </div>
    )
}

export default About
