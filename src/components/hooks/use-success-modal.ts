"use client"

import { useState } from "react"

interface SuccessModalConfig {
    title: string
    description: string
    buttonText: string
    onButtonClick: () => void
    image?: string
}

interface UseSuccessModalReturn {
    isOpen: boolean
    config: SuccessModalConfig | null
    openSuccessModal: (config: SuccessModalConfig) => void
    closeSuccessModal: () => void
}

export function useSuccessModal(): UseSuccessModalReturn {
    const [isOpen, setIsOpen] = useState(false)
    const [config, setConfig] = useState<SuccessModalConfig | null>(null)

    const openSuccessModal = (modalConfig: SuccessModalConfig) => {
        setConfig(modalConfig)
        setIsOpen(true)
    }

    const closeSuccessModal = () => {
        setIsOpen(false)
        // Reset config after animation completes
        setTimeout(() => setConfig(null), 300)
    }

    return {
        isOpen,
        config,
        openSuccessModal,
        closeSuccessModal,
    }
}
