import React, { useState, useEffect, useRef } from 'react'
import { BrowserMultiFormatReader, DecodeHintType, BarcodeFormat } from '@zxing/library'
import { Field, FormError, Icon, Modal } from './UI'

export default function QRScanner({ onScanComplete, onClose }) {
  const [scanning, setScanning] = useState(true)
  const [error, setError] = useState(null)
  const videoRef = useRef(null)
  const readerRef = useRef(null)
  const completed = useRef(false)
  const completeRef = useRef(onScanComplete)
  useEffect(() => { completeRef.current = onScanComplete }, [onScanComplete])
  function handleScan(data) {
    if (completed.current) return
    completed.current = true
    readerRef.current?.reset()
    completeRef.current(data)
  }
  useEffect(() => {
    let active = true
    const hints = new Map([[DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.QR_CODE]], [DecodeHintType.TRY_HARDER, true]])
    const reader = new BrowserMultiFormatReader(hints, { delayBetweenScanAttempts: 100, delayBetweenScans: 100 })
    readerRef.current = reader
    async function start() {
      try {
        const devices = await reader.listVideoInputDevices()
        if (!active) return
        if (!devices.length) { setError('No camera found. You can enter the QR code manually.'); setScanning(false); return }
        const preferred = devices.find(device => /back|rear/i.test(device.label)) || devices[0]
        await reader.decodeFromVideoDevice(preferred.deviceId, videoRef.current, (result, err) => {
          if (active && result) handleScan(result.text)
          if (active && err && !['NotFoundException','ChecksumException'].includes(err.name)) console.error('QR scan error:', err)
        })
        if (!active) reader.reset()
      } catch {
        if (active) { setError('Unable to access the camera. Allow camera permissions or enter the QR code manually.'); setScanning(false) }
      }
    }
    start()
    return () => { active = false; reader.reset() }
  }, [])
  return <Modal title="Scan QR code" onClose={onClose}><FormError error={error}/>{scanning && <><div className="scanner-video"><video ref={videoRef} playsInline/><div className="scanner-frame"/></div><p className="muted scanner-hint">Align the QR code within the frame.</p></>}<form className="form-stack" onSubmit={e => { e.preventDefault(); const value = e.target.qrInput.value.trim(); if (value) handleScan(value) }}><Field label="Enter QR code manually"><input required name="qrInput" placeholder="Paste booking QR data"/></Field><button className="btn primary full-width"><Icon name="qr"/>Verify booking</button></form></Modal>
}

