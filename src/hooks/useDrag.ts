// src/hooks/useDrag.ts

import { useState, useEffect, useCallback, RefObject } from 'react'
import { DragState, MapPosition } from '../types'

interface UseDragProps {
  containerRef: RefObject<HTMLDivElement>
  initialPosition?: MapPosition
  onDragEnd?: (position: MapPosition) => void
}

export const useDrag = ({ containerRef, initialPosition = { x: 0, y: 0 }, onDragEnd }: UseDragProps) => {
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    offsetX: initialPosition.x,
    offsetY: initialPosition.y
  })

  const [position, setPosition] = useState<MapPosition>(initialPosition)

  const handleMouseDown = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return
    
    // Prevent dragging on buttons or interactive elements
    if ((e.target as HTMLElement).closest('button')) return

    setDragState({
      isDragging: true,
      startX: e.clientX - position.x,
      startY: e.clientY - position.y,
      offsetX: position.x,
      offsetY: position.y
    })

    e.preventDefault()
  }, [position, containerRef])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.isDragging) return

    const newX = e.clientX - dragState.startX
    const newY = e.clientY - dragState.startY

    setPosition({ x: newX, y: newY })
  }, [dragState])

  const handleMouseUp = useCallback(() => {
    if (!dragState.isDragging) return

    setDragState(prev => ({ ...prev, isDragging: false }))
    
    if (onDragEnd) {
      onDragEnd(position)
    }
  }, [dragState.isDragging, position, onDragEnd])

  // Touch events for mobile
  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (!containerRef.current) return
    
    const touch = e.touches[0]
    
    setDragState({
      isDragging: true,
      startX: touch.clientX - position.x,
      startY: touch.clientY - position.y,
      offsetX: position.x,
      offsetY: position.y
    })

    e.preventDefault()
  }, [position, containerRef])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!dragState.isDragging) return

    const touch = e.touches[0]
    const newX = touch.clientX - dragState.startX
    const newY = touch.clientY - dragState.startY

    setPosition({ x: newX, y: newY })
  }, [dragState])

  const handleTouchEnd = useCallback(() => {
    handleMouseUp()
  }, [handleMouseUp])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Mouse events
    container.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    // Touch events
    container.addEventListener('touchstart', handleTouchStart, { passive: false })
    document.addEventListener('touchmove', handleTouchMove, { passive: false })
    document.addEventListener('touchend', handleTouchEnd)

    return () => {
      container.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      container.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleMouseDown, handleMouseMove, handleMouseUp, handleTouchStart, handleTouchMove, handleTouchEnd, containerRef])

  return {
    position,
    isDragging: dragState.isDragging,
    resetPosition: () => setPosition({ x: 0, y: 0 })
  }
}