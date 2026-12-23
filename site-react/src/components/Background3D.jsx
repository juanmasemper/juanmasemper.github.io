import React from 'react'
import Hyperspace from './Hyperspace'

export default function Background3D(){
  return (
    <div className="bg3d" aria-hidden="true">
      <div className="bg-orb orb-a" />
      <div className="bg-orb orb-b" />
      <div className="bg-orb orb-c" />
      <div className="bg-floor" />
      <Hyperspace />
    </div>
  )
}
