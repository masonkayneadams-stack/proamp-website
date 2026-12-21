'use client';
import {useEffect,useState} from 'react';
// Queensland's final smoke alarm date, midnight in Brisbane. Copy switches on its own once it passes.
const DEADLINE=Date.parse('2027-01-01T00:00:00+10:00');
export default function AfterDeadline({before,after}:{before:React.ReactNode,after:React.ReactNode}){const[past,setPast]=useState(false);useEffect(()=>{setPast(Date.now()>=DEADLINE)},[]);return <>{past?after:before}</>}
