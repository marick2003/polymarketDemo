import { defineStore } from 'pinia'

export const useWalletStore = defineStore('wallet', () => {
  const isConnected = ref(false)
  const address = ref('')
  const chainId = ref(137) // Polygon

  const shortAddress = computed(() => {
    if (!address.value) return ''
    return `${address.value.slice(0, 6)}...${address.value.slice(-4)}`
  })

  const balance = ref('0.00')

  function toggleConnect() {
    if (isConnected.value) {
      isConnected.value = false
      address.value = ''
      balance.value = '0.00'
    } else {
      // Simulate wallet connection (no real wagmi in demo)
      isConnected.value = true
      address.value =
        '0x' +
        Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
      balance.value = (Math.random() * 500 + 50).toFixed(2)
    }
  }

  return { isConnected, address, shortAddress, chainId, balance, toggleConnect }
})
