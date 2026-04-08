"use client"

import Header from '@/components/Header';
import './App.css'
import { useState } from 'react';
import Body from '@/components/Body';


function App() {

    const [visible, setVisible] = useState(true);

    const updateData = (visible: boolean) => {
        setVisible(visible)
    }

    return (
        <div>
            <button onClick={() => { setVisible(!visible) }} className='cursor-pointer'>TEST</button>
            <Header visible = {visible} updateData = {setVisible} />
            <h1>Hello Word</h1>
            {visible && <Body visible={visible}/>}
        </div>
    );
}

export default App;
