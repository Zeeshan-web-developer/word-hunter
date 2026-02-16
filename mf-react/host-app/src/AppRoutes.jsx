//Dashboard 
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './Home';
import About from './About';
import RemoteRoutes from "remote_app/Routes"

function AppRoutes() {
    return (
        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/todos/*" element={<RemoteRoutes />} />
</Routes>

    );
    }

export default AppRoutes;