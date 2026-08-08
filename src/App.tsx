import bg from "./assets/9f246aeda8ada61ecf308588b0e927a753936952.jpg"
import bg1 from "./assets/Photo.png"
import bg2 from "./assets/Photo 1 (1).png"
import bg3 from "./assets/Photo 2.png"
import bg4 from "./assets/photo 3.png"
import bg5 from "./assets/fi_2962303.png"
import bg6 from "./assets/fi_2061866.png"
import bg7 from "./assets/fi_2053323.png"
import bg8 from "./assets/fi_3251952.png"
import bg9 from "./assets/fi_5102957.png"
import bg10 from "./assets/0936ea25d88ba671221026cfd1984142d92de02a.jpg"
import bg11 from "./assets/Rectangle 98.png"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

import { Button } from "@/components/ui/button"

export function App() {
    return (
        <>
            <section
                className="relative h-[420px] bg-cover bg-center"
                style={{ backgroundImage: `url("${bg}")` }}
            >

                <div className="absolute inset-0 bg-black/45"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6">

                    <header className="flex items-center justify-between h-20">
                        <h1 className="text-white text-3xl font-extrabold tracking-tight">
                            DRIVOXE<span className="text-white">.</span>
                        </h1>
                        <nav className="hidden md:flex items-center gap-12 text-sm text-white">
                            <Button >Service</Button>
                            <Button >Cars</Button>
                            <Button >Pricing</Button>
                            <Button >About</Button>
                        </nav>

                        <div className="flex items-center gap-6">
                            <Button className="text-red-500 hover:text-red-600">Contact</Button>

                            <Button className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-6 py-2.5 rounded-full transition">Sign up</Button>
                        </div>
                    </header>


                    <div className="border-b border-white/20"></div>

                    <div className="pt-16">
                        <p className="uppercase tracking-wide text-white/80 text-sm">
                            Home/Cars/Cars Detail
                        </p>

                        <h2 className="mt-2 text-white text-6xl font-extrabold tracking-tight">
                            Car Details
                        </h2>
                    </div>

                </div>
            </section>
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid lg:grid-cols-2 gap-16 items-start">


                        <div>


                            <div className="bg-[#f8f8f8] rounded-sm overflow-hidden">
                                <img
                                    src={bg1}
                                    alt=""
                                    className="w-full h-[500px] object-contain"
                                />
                            </div>


                            <div className="grid grid-cols-3 gap-4 mt-4">

                                <div className="bg-[#f8f8f8] cursor-pointer hover:opacity-80 transition">
                                    <img
                                        src={bg2}
                                        className="w-full h-32 object-contain"
                                    />
                                </div>

                                <div className="bg-[#f8f8f8] cursor-pointer hover:opacity-80 transition">
                                    <img
                                        src={bg3}
                                        className="w-full h-32 object-contain"
                                    />
                                </div>

                                <div className="bg-[#f8f8f8] cursor-pointer hover:opacity-80 transition">
                                    <img
                                        src={bg4}
                                        className="w-full h-32 object-contain"
                                    />
                                </div>

                            </div>

                        </div>

                        <div className="pt-2">

                            <h1 className="text-5xl font-bold leading-tight text-zinc-900">
                                Vanguard CX2
                                <br />
                                Convertible
                            </h1>

                            <div className="mt-8">
                                <p className="uppercase text-xs tracking-[3px] text-gray-400">
                                    Starting At
                                </p>

                                <h2 className="text-5xl font-bold mt-1">
                                    $59<span className="text-3xl font-semibold">/day</span>
                                </h2>
                            </div>

                            <p className="mt-6 text-gray-500 leading-7 max-w-md">
                                Elevate your journey with the Ford Mustang Convertible,
                                the epitome of American muscle and open-air excitement.
                                Feel the wind in your hair as you experience the power,
                                style, and iconic allure of this classic masterpiece.
                            </p>


                            <div className="flex items-center gap-5 mt-10">

                                <Button className="w-9 h-9 text-3xl rounded-full border flex items-center justify-center">-</Button>

                                <span className="text-2xl font-semibold">
                                    1
                                </span>

                                <Button className="w-9 h-9 text-3xl rounded-full border flex items-center justify-center">+</Button>

                                <Button className="bg-red-500  hover:bg-red-600 text-white text-sm font-medium px-7 py-3 rounded-full transition">Book Now</Button>

                            </div>

                            <div className="mt-14">

                                <h3 className="uppercase text-sm font-semibold tracking-wide">
                                    Specifications
                                </h3>

                                <div className="grid grid-cols-2 gap-y-5 mt-6 text-sm">

                                    <div className="flex items-center gap-3">
                                        <img src={bg5} alt="" />
                                        <span className="text-sm ">Convertible</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <img src={bg7} alt="" />
                                        <span>Automatic</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <img src={bg6} alt="" />
                                        <span>5.0-liter V8</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <img src={bg9} alt="" />
                                        <span>4 passengers</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <img src={bg8} alt="" />
                                        <span>450 HP</span>
                                    </div>

                                </div>

                            </div>


                            <div className="mt-12">

                                <h3 className="uppercase text-sm font-semibold tracking-wide">
                                    In Color
                                </h3>

                                <div className="flex gap-4 mt-5">

                                    <button className="w-6 h-6 rounded-full bg-red-500 border-2 border-red-500"></button>

                                    <button className="w-6 h-6 rounded-full bg-black"></button>

                                    <button className="w-6 h-6 rounded-full bg-white border"></button>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </section>
            <section
                className="relative overflow-hidden py-20"
            >
                <div className="absolute inset-0 bg-white/90"></div>

                <div className="relative mx-auto max-w-7xl px-5">


                    <div className="grid  gap-10 lg:grid-cols-[280px_1fr]">

                        <div className=" hover:text-white">
                            <h2 className="text-5xl font-semibold tracking-tight text-black">
                                Car Features
                            </h2>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">

                            <div className="rounded-xl hover:bg-red-500 hover:text-white bg-gray-50 p-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    Convertible Top
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    Enjoy the open-air experience with an easy power-operated
                                    convertible top.
                                </p>
                            </div>

                            <div className="rounded-xl hover:text-white hover:bg-red-500 bg-gray-50 p-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    Sport Mode
                                </h3>

                                <p className="mt-2 text-sm leading-6 ">
                                    Unleash the full power of the V8 engine for an exhilarating ride.
                                </p>
                            </div>

                            <div className="rounded-xl hover:text-white hover:bg-red-500 bg-gray-50 p-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    Infotainment System
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    Stay connected with a modern and flexible multimedia system.
                                </p>
                            </div>

                            <div className="rounded-xl  hover:text-white hover:bg-red-500 bg-gray-50 p-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    Advanced Safety
                                </h3>

                                <p className="mt-2 text-sm leading-6 ">
                                    Benefit from modern safety features, including airbags and
                                    stability control.
                                </p>
                            </div>

                            <div className="rounded-xl hover:text-white hover:bg-red-500 bg-gray-50 p-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    Leather Interior
                                </h3>

                                <p className="mt-2 text-sm leading-6 ">
                                    Experience premium comfort with leather-trimmed seats and design.
                                </p>
                            </div>

                            <div className="rounded-xl hover:text-white hover:bg-red-500 bg-gray-50 p-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    Iconic Design
                                </h3>

                                <p className="mt-2 text-sm leading-6 ">
                                    Turn heads with the timeless, bold styling of the Ford Mustang.
                                </p>
                            </div>

                        </div>
                    </div>


                    <div className="mt-24 grid gap-10 lg:grid-cols-2">


                        <div>

                            <h3 className="mb-6 text-2xl font-semibold">
                                Booking and Reservations
                            </h3>


                            <Accordion defaultValue={["shipping"]} className="max-w-lg">
                                <AccordionItem value="shipping">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What are your shipping options?</AccordionTrigger>
                                    <AccordionContent>
                                        We offer standard (5-7 days), express (2-3 days), and overnight
                                        shipping. Free shipping on international orders.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="returns">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What is your return policy?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Returns accepted within 30 days. Items must be unused and in original
                                        packaging. Refunds processed within 5-7 business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>

                            <Accordion defaultValue={["shipping"]} className="max-w-lg">
                                <AccordionItem value="shipping">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What are your shipping options?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        We offer standard (5-7 days), express (2-3 days), and overnight
                                        shipping. Free shipping on international orders.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="returns">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What is your return policy?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Returns accepted within 30 days. Items must be unused and in original
                                        packaging. Refunds processed within 5-7 business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>





                        </div>


                        <div>

                            <h3 className="mb-6 text-2xl font-semibold">
                                Car Pickup and Return
                            </h3>

                            <Accordion defaultValue={["shipping"]} className="max-w-lg">
                                <AccordionItem value="shipping">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What are your shipping options?</AccordionTrigger>
                                    <AccordionContent>
                                        We offer standard (5-7 days), express (2-3 days), and overnight
                                        shipping. Free shipping on international orders.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="returns">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What is your return policy?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Returns accepted within 30 days. Items must be unused and in original
                                        packaging. Refunds processed within 5-7 business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 border-t hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>

                            <Accordion defaultValue={["shipping"]} className="max-w-lg">
                                <AccordionItem value="shipping">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What are your shipping options?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        We offer standard (5-7 days), express (2-3 days), and overnight
                                        shipping. Free shipping on international orders.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="returns">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What is your return policy?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Returns accepted within 30 days. Items must be unused and in original
                                        packaging. Refunds processed within 5-7 business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 border-t hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>



                        </div>

                    </div>

                </div>
            </section>
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-5">

                    <div className="mb-10 flex items-center justify-between">
                        <h2 className="text-5xl font-semibold tracking-tight">
                            You may also like
                        </h2>

                        <div className="flex gap-3">
                            <Button className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-400 text-white transition hover:bg-red-600">

                                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>


                            </Button>

                            <Button className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600">

                                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>


                            </Button>
                        </div>
                    </div>


                    <div className="mb-20 flex gap-5 overflow-hidden">


                        <div
                            className="w-[190px] rounded-xl border-4 border-red-500 bg-white p-5 text-center shadow-sm">

                            <img
                                src={bg11}
                                alt=""
                                className="mx-auto h-24 object-contain" />

                            <h3 className="mt-4 text-sm font-semibold">
                                Vanquard Phoenix C-Class
                            </h3>

                            <p className="mt-2 text-red-500 font-medium">
                                $49/day
                            </p>

                        </div>

                        <div className="w-[190px] rounded-xl border bg-white p-5 text-center shadow-sm">

                            <img
                                src={bg11}
                                className="mx-auto h-24 object-contain" />

                            <h3 className="mt-4 text-sm font-semibold">
                                Horizon Mirage Convertible
                            </h3>

                            <p className="mt-2 font-medium">
                                $59/day
                            </p>

                        </div>

                        <div className="w-[190px] rounded-xl border bg-white p-5 text-center shadow-sm">

                            <img
                                src={bg11}
                                className="mx-auto h-24 object-contain" />

                            <h3 className="mt-4 text-sm font-semibold">
                                Apex Auto Typhoon Model 3
                            </h3>

                            <p className="mt-2 font-medium">
                                $59/day
                            </p>

                        </div>

                        <div className="w-[190px] rounded-xl border bg-white p-5 text-center shadow-sm">

                            <img
                                src={bg11}
                                className="mx-auto h-24 object-contain" />

                            <h3 className="mt-4 text-sm font-semibold">
                                Radiant Solstice Convertible
                            </h3>

                            <p className="mt-2 font-medium">
                                $79/day
                            </p>

                        </div>

                        <div className="w-[190px] rounded-xl border bg-white p-5 text-center shadow-sm  ">

                            <img
                                src={bg11}
                                className="mx-auto h-24 object-contain" />

                            <h3 className="mt-4 text-sm font-semibold">
                                Aurora X6 Nebula Minivan
                            </h3>

                            <p className="mt-2 font-medium">
                                $69/day
                            </p>

                        </div>

                    </div>


                    <div className="grid gap-10 lg:grid-cols-2">


                        <div>

                            <h3 className="mb-6 text-2xl font-semibold">
                                Payment and Billing
                            </h3>

                            <Accordion defaultValue={["shipping"]} className="max-w-lg ">
                                <AccordionItem  value="shipping">
                                    <AccordionTrigger className="py-2.5 border-t hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What are your shipping options?</AccordionTrigger>
                                    <AccordionContent>
                                        We offer standard (5-7 days), express (2-3 days), and overnight
                                        shipping. Free shipping on international orders.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="returns">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5">What is your return policy?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Returns accepted within 30 days. Items must be unused and in original
                                        packaging. Refunds processed within 5-7 business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 border-t hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 border-t hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>

                        </div>


                        <div>

                            <h3 className="mb-6 text-2xl font-semibold">
                                Additional Services
                            </h3>

                            <Accordion defaultValue={["shipping"]} className="max-w-lg">
                                <AccordionItem value="shipping">
                                    <AccordionTrigger className="py-2.5 border-t hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What are your shipping options?</AccordionTrigger>
                                    <AccordionContent>
                                        We offer standard (5-7 days), express (2-3 days), and overnight
                                        shipping. Free shipping on international orders.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="returns">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">What is your return policy?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Returns accepted within 30 days. Items must be unused and in original
                                        packaging. Refunds processed within 5-7 business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="support">
                                    <AccordionTrigger className="py-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-t border-gray-200 my-2 p-2.5 hover:bg-red-500  hover:text-white transition-colors duration-500 border-gray-200 my-2 p-2.5 hover:text-white">How can I contact customer support?</AccordionTrigger>
                                    <AccordionContent className="py-2.5 border-t border-gray-200 my-2 p-2.5">
                                        Reach us via email, live chat, or phone. We respond within 24 hours
                                        during business days.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>

                        </div>

                    </div>

                </div>
            </section>
            <footer className="pt-20 pb-10">
                <div className="mx-auto max-w-7xl px-5">

                    <div
                        className="relative overflow-hidden rounded-3xl bg-black px-10 py-16">

                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
                            style={{ backgroundImage: `url("${bg10}")` }}
                        ></div>

                        <div className="absolute inset-0 bg-black/50"></div>

                        <div className="relative flex flex-col items-center text-center">

                            <h2 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">Book Your Adventure <br/>Today and Feel the Power <br/>of the Open Road.</h2>

                           <Button className="mt-8 rounded-full bg-red-500 px-8 py-5 text-sm font-medium text-white transition hover:bg-red-600">Let's Drive with Us</Button>

                        </div>
                    </div>


                    <div
                        className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_auto_auto_auto]">

                        <div>

                            <h3 className="text-5xl font-semibold tracking-tight">
                                Don’t Miss a Thing
                            </h3>

                            <p className="mt-4 text-gray-500">
                                Subscribe to our newsletter for exclusive deals and updates.
                            </p>

                            <form className="mt-10 max-w-md">
                                <input
                                    type="email"
                                    placeholder="Enter email address for newsletter..."
                                    className="w-full rounded-full border border-gray-300 px-6 py-4 outline-none transition focus:border-red-500"/>
                                    
                            </form>

                        </div>


                        <div>

                            <h4 className="mb-5 text-xl font-semibold">
                                Quick Link
                            </h4>

                            <ul className="space-y-3 text-gray-600">
                                <li><a href="#" className="hover:text-red-500">About us</a></li>
                                <li><a href="#" className="hover:text-red-500">Who we are</a></li>
                                <li><a href="#" className="hover:text-red-500">Contact Us</a></li>
                            </ul>

                        </div>

                        <div>

                            <h4 className="mb-5 text-xl font-semibold">
                                The Cars
                            </h4>

                            <ul className="space-y-3 text-gray-600">
                                <li><a href="#" className="hover:text-red-500">How it works</a></li>
                                <li><a href="#" className="hover:text-red-500">Pick a car</a></li>
                                <li><a href="#" className="hover:text-red-500">FAQs</a></li>
                            </ul>

                        </div>


                        <div>

                            <h4 className="mb-5 text-xl font-semibold">
                                Social Media
                            </h4>

                            <ul className="space-y-3 text-gray-600">
                                <li><a href="#" className="hover:text-red-500">Facebook</a></li>
                                <li><a href="#" className="hover:text-red-500">Instagram</a></li>
                                <li><a href="#" className="hover:text-red-500">Twitter</a></li>
                            </ul>

                        </div>

                    </div>


                    <div
                        className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-sm text-gray-500 md:flex-row">

                        <p>
                            Copyright © 2023 GoCar. All rights reserved.
                        </p>

                        <a
                            href="#top"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600">

                            <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24">

                                <path d="M12 19V5" />
                                <path d="M5 12l7-7 7 7" />

                            </svg>

                        </a>

                    </div>

                </div>
            </footer>
        </>
    )
}

export default App
