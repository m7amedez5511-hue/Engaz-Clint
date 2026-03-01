import { QR } from '@/images'
import Image from 'next/image'
import React from 'react'
import QrPay from './QrPay'
import EWallet from './E-wallet'
import Instapay from './instaPay'
import PayLink from './PayLink'

export default function PaymentMethods() {
  return (
    <div className='flex flex-col justify-center items-start gap-6'>



    <QrPay/>
    


      {/* The button to open modal QR */}

    <EWallet/>

  {/* instaPay */}
  <Instapay/>

  {/* link */}
  <PayLink/>




    </div>
  )
}
