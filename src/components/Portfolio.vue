<template>
    <section id="portfolio" class="border-t border-line bg-surface py-8">
        <div class="shell">
            <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <h2 class="section-title">Projects</h2>
                <div role="tablist" aria-label="Project type" class="flex gap-5" @keydown="onKeydown">
                    <button v-for="tab in tabs" :id="`tab-${tab.id}`" :key="tab.id" type="button" role="tab"
                        :aria-selected="active === tab.id" :aria-controls="`panel-${tab.id}`"
                        :tabindex="active === tab.id ? 0 : -1"
                        class="border-b-2 px-1 py-2 font-medium transition-colors"
                        :class="active === tab.id ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'"
                        @click="active = tab.id">{{ tab.label }} ({{ tab.projects.length }})</button>
                </div>
            </div>
            <div v-for="tab in tabs" v-show="active === tab.id" :id="`panel-${tab.id}`" :key="tab.id"
                role="tabpanel" :aria-labelledby="`tab-${tab.id}`">
                <ul class="mt-3 divide-y divide-line">
                    <li v-for="p in tab.projects" :key="p.id">
                        <a :href="p.url" target="_blank" rel="noopener" class="group grid gap-x-4 py-4 sm:gap-x-6"
                            :class="p.image ? 'grid-cols-[6rem_1fr] sm:grid-cols-[9rem_11rem_1fr]' : 'sm:grid-cols-[11rem_1fr]'">
                            <img v-if="p.image" :src="p.image" alt="" width="480" height="270" loading="lazy"
                                class="aspect-video w-full rounded border border-line object-cover object-top" />
                            <div>
                                <h3 class="font-semibold group-hover:text-accent group-hover:underline underline-offset-4">{{ p.title }}</h3>
                                <p class="text-sm text-muted">{{ p.type }}</p>
                            </div>
                            <p class="mt-2 text-sm leading-relaxed text-muted sm:mt-0"
                                :class="{ 'col-span-2 sm:col-span-1': p.image }">{{ p.description }}</p>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>

<script>
import { nextTick, ref } from "vue"

// Image imports for Vite
import cukuranImg from "../assets/previews/cukuran.webp"
import simpleDexImg from "../assets/previews/simple_dex.webp"
import simpleCrowdfundingImg from "../assets/previews/simple_crowdfunding.webp"
import cryptoTrackerImg from "../assets/previews/crypto_tracker.webp"
import kasirbangImg from "../assets/previews/kasirbang.webp"
import kasirbangMultibizImg from "../assets/previews/kasirbang_multibiz.webp"
import konselaImg from "../assets/previews/konsela.webp"

export default {
    name: "Portfolio",
    setup() {
        const apps = [
            {
                id: 5,
                title: 'Kasirbang',
                type: 'Web app',
                description: 'A powerful POS (Point of Sale) solution that works seamlessly offline. Designed for retail and service businesses to manage transactions and inventory without needing an internet connection.',
                image: kasirbangImg,
                url: 'https://kasirbang.netlify.app'
            }, {
                id: 6,
                title: 'Kasirbang Multibiz',
                type: 'Web app',
                description: 'An enterprise-grade dashboard for multi-branch business management. Monitor stock levels, sales performance, and profitability across all your business locations in one centralized platform.',
                image: kasirbangMultibizImg,
                url: 'https://kasirbang-multibiz.netlify.app'
            }, {
                id: 7,
                title: 'Konsela',
                type: 'Web app',
                description: 'A comprehensive school management tool for BK (Counseling) teachers. Easily track student attendance, manage counseling sessions, and analyze student capabilities to guide them in choosing their academic concentrations (Engineering, IPA, or IPS).',
                image: konselaImg,
                url: 'https://konsela.netlify.app/login'
            }, {
                id: 1,
                title: 'Cukuran',
                type: 'Web app',
                description: 'A local barbershop management platform that helps barbers organize their products, track sales, and connect with suppliers more efficiently.',
                image: cukuranImg,
                url: 'https://cukuran.vercel.app'
            }, {
                id: 2,
                title: 'Simple DEX',
                type: 'Web3',
                description: 'This DEX allows users to swap between two ERC-20 tokens, get faucet and import token directly on-chain. Demonstrates core DEX functions on Ethereum Testnet.',
                image: simpleDexImg,
                url: 'https://simple-dex-lime.vercel.app'
            }, {
                id: 3,
                title: 'Simple Crowdfunding',
                type: 'Web3',
                description: 'A decentralized crowdfunding platform enabling anyone to create and fund campaigns directly on the Ethereum Testnet blockchain.',
                image: simpleCrowdfundingImg,
                url: 'https://simple-crowdfunding.vercel.app/'
            }, {
                id: 4,
                title: 'Crypto Tracker',
                type: 'Web app',
                description: 'A lightweight crypto tracker that fetches live market data from the CoinGecko API to display real-time prices and trends.',
                image: cryptoTrackerImg,
                url: 'https://dompet-koin.vercel.app/'
            }
        ]

        const tools = [
            {
                id: 8,
                title: 'Medic',
                type: 'Go, macOS and Windows',
                description: 'See what fills your disk and memory, clean what is safe to delete, and uninstall apps with everything they left behind. Read-only by default, with a menu bar app for Mac.',
                url: 'https://github.com/f-bahesna/medic'
            }, {
                id: 9,
                title: 'Bisik',
                type: 'Python, macOS',
                description: 'Voice dictation for Mac that runs fully offline on Whisper. Press fn twice, speak, and the text is pasted into the active app. Supports Indonesian and English.',
                url: 'https://github.com/f-bahesna/bisik'
            }, {
                id: 10,
                title: 'AI Honeypot Lab',
                type: 'Go, learning project',
                description: 'A hands-on security lab that runs a fake server on your own laptop, records simulated attacks, monitors file changes, and uses an AI helper to explain what happened.',
                url: 'https://github.com/f-bahesna/ai-honeypot-lab'
            }, {
                id: 11,
                title: 'Ayo Remi',
                type: 'Go, React',
                description: 'A real-time online card game for four players, based on Remi (Rummy style) rules, with game state synced over WebSockets.',
                url: 'https://github.com/f-bahesna/ayo-remi'
            }
        ]

        const tabs = [
            { id: 'apps', label: 'Apps', projects: apps },
            { id: 'tools', label: 'Tools', projects: tools }
        ]
        const active = ref('apps')

        const onKeydown = async (e) => {
            const current = tabs.findIndex(tab => tab.id === active.value)
            const target = {
                ArrowRight: (current + 1) % tabs.length,
                ArrowLeft: (current - 1 + tabs.length) % tabs.length,
                Home: 0,
                End: tabs.length - 1
            }[e.key]
            if (target === undefined) return
            e.preventDefault()
            active.value = tabs[target].id
            await nextTick()
            document.getElementById(`tab-${active.value}`).focus()
        }

        return { tabs, active, onKeydown }
    }
}
</script>
