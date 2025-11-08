"use client";
import React, { useMemo, useState } from "react";
import after from "../../assets/after.png";
import before2 from "../../assets/before-1.png";
import before from "../../assets/before.png";
import divCrProRating from "../../assets/div-cr-pro-rating.svg";
import image from "../../assets/10-jpg-1.png";
import page112 from "../../assets/page-1-1-2.png";
import page113 from "../../assets/page-1-1-2.png";
import page11 from "../../assets/page-1-1-1.png";
import vector2 from "../../assets/vector-2.svg";
import vector3 from "../../assets/vector-3.svg";
import vector5 from "../../assets/vector-5.svg";
import vector6 from "../../assets/vector-6.svg";
import vector7 from "../../assets/vector-8.svg";
import vector8 from "../../assets/vector-8.svg";
import vector9 from "../../assets/vector-8.svg";
import vector10 from "../../assets/vector-10.svg";
import vector11 from "../../assets/vector-12.svg";
import vector12 from "../../assets/vector-12.svg";
import vector13 from "../../assets/vector-14.svg";
import vector14 from "../../assets/vector-14.svg";
import vector15 from "../../assets/vector-15.svg";
import vector16 from "../../assets/vector-16.svg";
import vector17 from "../../assets/vector-16.svg";
import vector18 from "../../assets/vector-20.svg";
import vector19 from "../../assets/vector-20.svg";
import vector20 from "../../assets/vector-20.svg";
import vector21 from "../../assets/vector-21.svg";
import vector22 from "../../assets/vector-22.svg";
import vector23 from "../../assets/vector-23.svg";
import vector24 from "../../assets/vector-23.svg";
import vector25 from "../../assets/vector-25.svg";
import vector26 from "../../assets/vector-27.svg";
import vector27 from "../../assets/vector-27.svg";
import vector28 from "../../assets/vector-29.svg";
import vector29 from "../../assets/vector-29.svg";
import vector30 from "../../assets/vector-31.svg";
import vector31 from "../../assets/vector-31.svg";
import vector32 from "../../assets/vector-33.svg";
import vector33 from "../../assets/vector-33.svg";
import vector34 from "../../assets/vector-33.svg";
import vector from "../../assets/vector-2.svg";
import { useCart } from '../../context/CartContext';
import { postOrder, sendOtp, verifyOtp } from '../../lib/api';

// Note: this checkout page uses the existing layout/visuals but wires the summary and place order button

export default function Checkout(): React.ReactElement {
    const { items, clear, updateQty, remove } = useCart();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [otpId, setOtpId] = useState<number | null>(null);
    const [otpCode, setOtpCode] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [verifying, setVerifying] = useState(false);
    // billing fields
    const [lastName, setLastName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postCode, setPostCode] = useState('');
    const [country, setCountry] = useState('');
    const [region, setRegion] = useState('');

    function getMissingRequiredFields() {
        const required = [
            { key: 'name', label: 'First name', val: name },
            { key: 'email', label: 'Email', val: email },
            { key: 'address', label: 'Address', val: address },
            { key: 'city', label: 'City', val: city },
            { key: 'postCode', label: 'Post code', val: postCode },
            { key: 'country', label: 'Country', val: country },
        ];
        return required.filter(r => !r.val).map(r => r.label);
    }

    const subTotal = useMemo(() => {
        return items.reduce((s, it) => {
            const priceNum = Number(String(it.price).replace(/[^0-9.-]+/g, '')) || 0;
            return s + priceNum * (it.quantity || 0);
        }, 0);
    }, [items]);

    const delivery = items.length ? 5.0 : 0.0;
    const total = subTotal + delivery;

    async function handlePlaceOrder() {
        // Instead of placing order directly, send OTP to the customer's email
        if (!name || !email) {
            setMessage('Please enter name and email before placing order.');
            return;
        }
        // require billing details
        if (!address || !city || !postCode || !country) {
            setMessage('Please enter your billing address, city, post code and country before placing order.');
            return;
        }
        if (!items.length) {
            setMessage('Cart is empty');
            return;
        }
        setLoading(true);
        setMessage(null);
        const payload = {
            customer: { name, email },
            billing: { lastName, address, city, postCode, country, region },
            items: items.map((i) => ({ product_id: i.product_id, quantity: i.quantity }))
        };
        try {
            const resp = await sendOtp(payload);
            setOtpId(resp.otpId ?? null);
            setOtpSent(true);
            setMessage('OTP sent to your email. Please enter it below to verify and place the order.');
        } catch (err: any) {
            setMessage(String(err.message || err));
        } finally {
            setLoading(false);
        }
    }

    async function handleVerify() {
        if (!otpId) return setMessage('No OTP session. Please click Place Order to request OTP.');
        if (!otpCode) return setMessage('Enter the OTP sent to your email.');
        setVerifying(true);
        setMessage(null);
        try {
            const resp = await verifyOtp({ otpId, code: otpCode });
            setMessage(`Order placed successfully (#${resp.orderId}). Confirmation sent to your email.`);
            clear();
            // reset OTP state
            setOtpId(null);
            setOtpCode('');
            setOtpSent(false);
        } catch (err: any) {
            setMessage(String(err.message || err));
        } finally {
            setVerifying(false);
        }
    }

    return (
        <div className="bg-white w-full min-w-[1920px] min-h-[2170.19px] relative">
            <div className="absolute w-full top-[142px] left-0 h-[70px] flex gap-[1069.9px] bg-[#f53d32]">
                <div className="flex items-center justify-center mt-[25.5px] w-[93.55px] h-[19px] ml-[312px] font-['Manrope-Bold',Helvetica] font-bold text-white text-[19px] tracking-[0.48px] leading-[19px] whitespace-nowrap">
                    Checkout
                </div>

                <div className="mt-0 h-[18.19px] w-[132.59px] self-center relative">
                    <div className="absolute -top-px left-0 w-[133px] h-5 flex items-center justify-center font-['Poppins-Medium',Helvetica] font-medium text-neutral-200 text-sm tracking-[0.48px] leading-[18.2px] whitespace-nowrap">
                        Home - Checkout
                    </div>

                    <div className="absolute -top-px left-0 w-[133px] h-5 flex items-center justify-center font-['Poppins-Medium',Helvetica] font-medium text-neutral-200 text-sm tracking-[0.48px] leading-[18.2px] whitespace-nowrap">
                        Home - Checkout
                    </div>
                </div>
            </div>

            <div className="absolute w-[calc(100%-1480px)] h-[calc(100%-925px)] top-[312px] left-[300px] flex flex-col gap-[21px]">
                <div className="ml-3 mr-3 flex-1 max-h-[414px] relative bg-white rounded-[5px] border border-solid border-[#e9e9e9]">
                    <div className="absolute top-4 left-4 w-[92px] h-6 flex items-center justify-center font-semibold text-black text-xl">Summary</div>

                    <div className="p-6 pt-16">
                        {items.length === 0 ? (
                            <div className="text-gray-500">Your cart is empty.</div>
                        ) : (
                            <div className="space-y-4">
                                {items.map((it) => (
                                    <div key={it.product_id} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {it.img ? (
                                                // img may be an imported file object or url
                                                <img src={(it.img as any).src || it.img} alt={it.title} className="w-16 h-16 object-cover rounded" />
                                            ) : (
                                                <div className="w-16 h-16 bg-gray-100 rounded" />
                                            )}

                                            <div>
                                                <div className="font-medium">{it.title || `Product ${it.product_id}`}</div>
                                                <div className="text-sm text-gray-500">{it.price}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <button onClick={() => updateQty(it.product_id, Math.max(1, (it.quantity || 1) - 1))} className="px-2 py-1 bg-gray-200 rounded">-</button>
                                            <div className="px-2">{it.quantity}</div>
                                            <button onClick={() => updateQty(it.product_id, (it.quantity || 1) + 1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                                            <button onClick={() => remove(it.product_id)} className="ml-3 text-sm text-red-600">Remove</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-6 border-t pt-4 flex justify-between">
                            <div className="text-sm text-gray-600">Sub-Total</div>
                            <div className="font-semibold">${subTotal.toFixed(2)}</div>
                        </div>

                        <div className="flex justify-between mt-2">
                            <div className="text-sm text-gray-600">Delivery</div>
                            <div className="font-semibold">${delivery.toFixed(2)}</div>
                        </div>

                        <div className="flex justify-between mt-2">
                            <div className="text-lg font-bold">Total</div>
                            <div className="text-lg font-bold">${total.toFixed(2)}</div>
                        </div>
                    </div>
                </div>

                <div className="max-h-[189px] ml-3 mr-3 flex-1 relative bg-white rounded-[5px] border border-solid border-[#e9e9e9]">
                    <div className="absolute top-4 left-4 w-[155px] h-6 flex items-center justify-center font-[:'Segoe_UI-Semibold',Helvetica] font-normal text-black text-xl tracking-[0] leading-6 whitespace-nowrap">
                        Delivery Method
                    </div>

                    <p className="absolute top-[60px] left-4 w-[360px] h-[38px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#7a7a7a] text-[13.9px] tracking-[0] leading-6">
                        Please select the preferred shipping method to use on this
                        <br />
                        order.
                    </p>

                    <div className="absolute top-[118px] left-4 w-[93px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                        Free Shipping
                    </div>

                    <div className="absolute top-[145px] left-4 w-4 h-4 bg-white rounded-2xl border border-solid border-[#f53d32]" />

                    <div className="absolute top-[145px] left-[42px] w-[81px] h-4 flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0] leading-4 whitespace-nowrap">
                        Rate - $0 .00
                    </div>

                    <div className="absolute top-[149px] left-5 w-2 h-2 bg-[#f53d32] rounded-lg" />

                    <div className="absolute top-[118px] left-52 w-[60px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                        Flat Rate
                    </div>

                    <div className="absolute top-[145px] left-52 w-4 h-4 bg-white rounded-2xl border border-solid border-[#dddddd]" />

                    <div className="absolute top-[145px] left-[234px] w-[77px] h-4 flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0] leading-4 whitespace-nowrap">
                        Rate - $5.00
                    </div>
                </div>

                <div className="max-h-[217px] ml-3 mr-3 flex-1 relative bg-white rounded-[5px] border border-solid border-[#e9e9e9]">
                    <div className="absolute top-4 left-4 w-40 h-6 flex items-center justify-center font-[:'Segoe_UI-Semibold',Helvetica] font-normal text-black text-xl tracking-[0] leading-6 whitespace-nowrap">
                        Payment Method
                    </div>

                    <p className="absolute top-[60px] left-4 w-[361px] h-[38px] flex items-center justify-center font-[:'Segoe_UI-Light',Helvetica] font-light text-[#7a7a7a] text-sm tracking-[0] leading-6">
                        Please select the preferred payment method to use on this
                        <br />
                        order.
                    </p>

                    <div className="absolute top-[120px] left-4 w-4 h-4 bg-white rounded-2xl border border-solid border-[#f53d32]" />

                    <div className="absolute top-[120px] left-[42px] w-[110px] h-4 flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0] leading-4 whitespace-nowrap">
                        Cash On Delivery
                    </div>

                    <div className="absolute top-[124px] left-5 w-2 h-2 bg-[#f53d32] rounded-lg" />

                    <div className="absolute top-[151px] left-4 w-4 h-4 bg-white rounded-2xl border border-solid border-[#dddddd]" />

                    <div className="absolute top-[151px] left-[42px] w-[23px] h-4 flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0] leading-4 whitespace-nowrap">
                        UPI
                    </div>

                    <div className="absolute top-[182px] left-4 w-4 h-4 bg-white rounded-2xl border border-solid border-[#dddddd]" />

                    <div className="absolute top-[182px] left-[42px] w-[87px] h-4 flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0] leading-4 whitespace-nowrap">
                        Bank Transfer
                    </div>
                </div>

                <div className="max-h-[101px] ml-3 mr-3 flex-1 relative bg-white rounded-[5px] border border-solid border-[#e9e9e9]">
                    <div className="absolute top-4 left-4 w-40 h-6 flex items-center justify-center font-[:'Segoe_UI-Semibold',Helvetica] font-normal text-black text-xl tracking-[0] leading-6 whitespace-nowrap">
                        Payment Method
                    </div>

                    <div className="absolute w-[calc(100%-81px)] top-[calc(50.00%+4px)] left-4 h-[30px] bg-[url(/payment-png.png)] bg-cover bg-position-[50%_50%]" />
                </div>
            </div>

            <div className="absolute w-[calc(100%-1064px)] top-[312px] left-[752px] h-[435px] bg-white rounded-[5px] border border-solid border-[#e9e9e9]">
                <div className="absolute top-[25px] left-[25px] w-32 h-5 flex items-center justify-center font-[:'Montserrat-SemiBold',Helvetica] font-semibold text-[#2b2b2d] text-xl tracking-[0] leading-5 whitespace-nowrap">
                    Customer
                </div>

                <div className="absolute top-[70px] left-[25px] w-[119px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Checkout Options
                </div>

                <div className="absolute top-[145px] left-[25px] w-[97px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Email Address
                </div>

                <div className="absolute w-[calc(100%-50px)] top-[171px] left-[25px] h-[50px] flex rounded-[5px] border border-solid border-[#e9e9e9] items-center px-2">
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-1 px-3 py-2 rounded border-0 focus:outline-none"
                    />
                    <button
                        onClick={handlePlaceOrder}
                        disabled={loading || !email || !name || !address || !city || !postCode || !country}
                        className="ml-2 px-3 py-2 rounded bg-[#f53d32] text-white font-semibold"
                    >
                        {loading ? 'Sending...' : (otpSent ? 'Resend' : 'Send OTP')}
                    </button>
                </div>


                <div className="w-[calc(100%-50px)] top-[272px] left-[25px] h-[50px] absolute flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="Enter your OTP"
                        className="w-full px-4 py-3 rounded border-0 focus:outline-none"
                        maxLength={8}
                        inputMode="numeric"
                    />
                </div>

                <div className="absolute top-[235px] left-[25px] w-[calc(100%-50px)] text-sm">
                    {otpSent ? (
                        <div className="text-green-600">OTP sent to {email}. Enter it below and click Verify.</div>
                    ) : (() => {
                        const missing = getMissingRequiredFields();
                        if (missing.length) {
                            return <div className="text-red-600">Cannot send OTP. Please fill: {missing.join(', ')}</div>;
                        }
                        if (message) {
                            return <div className="text-red-600">{message}</div>;
                        }
                        return null;
                    })()}
                </div>

                <div className="absolute top-[calc(50.00%+142px)] left-[322px] w-[106px] h-10 flex justify-center">
                    <button onClick={handleVerify} disabled={!otpSent || !otpCode || verifying} className="w-full h-full bg-[#f53d32] rounded-[5px] text-white font-bold">
                        {verifying ? 'Verifying...' : 'Verify'}
                    </button>
                </div>

                <div className="absolute top-[110px] left-[25px] w-[211px] h-5 flex items-center justify-center font-[:'Montserrat-SemiBold',Helvetica] font-semibold text-[#2b2b2d] text-xl tracking-[0] leading-5 whitespace-nowrap">
                    Returning Customer
                </div>
            </div>

            <div className="absolute w-[calc(100%-1069px)] top-[766px] left-[752px] h-[530px] bg-white rounded-[5px] border border-solid border-[#e9e9e9]">
                <div className="absolute top-[25px] left-[25px] w-[143px] h-6 flex items-center justify-center font-[:'Montserrat-SemiBold',Helvetica] font-semibold text-[#2b2b2d] text-xl tracking-[0] leading-6 whitespace-nowrap">
                    Billing Details
                </div>

                <div className="absolute top-[75px] left-[25px] w-[119px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Checkout Options
                </div>

                <div className="absolute top-[117px] left-[25px] w-[79px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    First Name*
                </div>

                <div className="w-[calc(100%-468px)] top-[139px] left-[25px] h-[50px] absolute flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="First name"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />
                </div>

                <div className="absolute top-[116px] left-[444px] w-[78px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Last Name*
                </div>

                <div className="w-[calc(100%-468px)] top-[139px] left-[443px] h-[50px] absolute flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last name"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />
                </div>

                <div className="absolute top-[217px] left-[25px] w-[55px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Address
                </div>

                <div className="w-[calc(100%-50px)] top-[239px] left-[25px] h-[50px] absolute flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Address Line 1"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />
                </div>

                <div className="absolute top-[317px] left-[25px] w-9 h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    City *
                </div>

                <div className="absolute w-[calc(100%-468px)] top-[339px] left-[25px] h-[50px] flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />

                    <div className="mt-px -mb-px w-[44.48px] flex">
                        <div className="w-[24.48px] h-[50px] ml-2.5 relative">
                            <img
                                className="absolute w-[52.50%] h-[15.68%] top-[42.16%] left-0"
                                alt="Vector"
                                src={vector.src}
                            />
                        </div>
                    </div>
                </div>

                <div className="absolute top-[316px] left-[443px] w-[70px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Post Code
                </div>

                <div className="w-[calc(100%-468px)] top-[338px] left-[443px] h-[50px] absolute flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={postCode}
                        onChange={(e) => setPostCode(e.target.value)}
                        placeholder="Post Code"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />
                </div>

                <div className="absolute top-[417px] left-[25px] w-[63px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[14.9px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Country *
                </div>

                <div className="absolute w-[calc(100%-468px)] top-[439px] left-[25px] h-[50px] flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Country"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />

                    <div className="mt-px -mb-px w-[44.48px] flex">
                        <div className="w-[24.48px] h-[50px] ml-2.5 relative">
                            <img
                                className="absolute w-[52.50%] h-[15.68%] top-[42.16%] left-0"
                                alt="Vector"
                                src={vector2.src}
                            />
                        </div>
                    </div>
                </div>

                <div className="absolute top-[416px] left-[443px] w-[86px] h-[15px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#2b2b2d] text-[15px] tracking-[0] leading-[15px] whitespace-nowrap">
                    Region State
                </div>

                <div className="absolute w-[calc(100%-468px)] top-[438px] left-[443px] h-[50px] flex rounded-[5px] border border-solid border-[#e9e9e9]">
                    <input
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        placeholder="Region / State"
                        className="w-full px-3 py-3 rounded border-0 focus:outline-none"
                    />

                    <div className="mt-px -mb-px w-[44.48px] flex">
                        <div className="w-[24.48px] h-[50px] ml-2.5 relative">
                            <img
                                className="absolute w-[52.50%] h-[15.68%] top-[42.16%] left-0"
                                alt="Vector"
                                src={vector3.src}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute h-[calc(100%-2130px)] top-[1315px] right-[317px] w-[130px] flex flex-col items-stretch">
                <div className="w-full bg-[#f53d32] rounded-[5px]">
                <button
                    disabled={loading || !email || !name || !address || !city || !postCode || !country}
                    onClick={handlePlaceOrder}
                    className="w-full h-full flex items-center justify-center text-white font-bold"
                >
                    {loading ? 'Sending...' : (otpSent ? 'Resend OTP' : 'Send OTP')}
                </button>
                </div>
                {/* helper text showing missing required fields when button is disabled */}
                <div className="mt-2 text-xs text-gray-600 px-1">
                    {(!otpSent && (loading === false)) && (() => {
                        const missing = getMissingRequiredFields();
                        if (missing.length) return <div>Please fill: {missing.join(', ')}</div>;
                        return null;
                    })()}
                </div>
            </div>

            

            <div className="absolute top-[1028px] left-[1868px] w-9 h-9 bg-[url(/vector-4.svg)] bg-position-[100%_100%]" />

            <div className="absolute top-[1027px] left-[1867px] w-[38px] h-[38px] flex bg-white rounded-[20px] border border-solid border-[#64b496]">
                <div className="mt-[7px] w-[20.48px] h-5 ml-[8.8px] relative">
                    <img
                        className="absolute w-[63.31%] h-[66.67%] top-[16.67%] left-0"
                        alt="Vector"
                        src={vector5.src}
                    />
                </div>
            </div>

            <div className="absolute top-[1027px] left-[1867px] w-[38px] h-[38px] flex bg-white rounded-[20px] border border-solid border-[#64b496]">
                <div className="mt-[7px] w-[20.48px] h-5 ml-[8.8px] relative">
                    <img
                        className="absolute w-[63.31%] h-[66.67%] top-[16.67%] left-0"
                        alt="Vector"
                        src={vector6.src}
                    />
                </div>
            </div>

            <header className="absolute w-full top-0 left-0 h-[142px] flex flex-col bg-white [border-top-style:none] [border-right-style:none] border-b [border-bottom-style:solid] [border-left-style:none] border-[#e9e9e9]">
                <div className="flex-1 max-h-[55px] relative bg-white shadow-[0px_0px_8px_#33333333]">
                    <div className="absolute top-2.5 left-[312px] w-[35px] h-[35px] flex rounded-[5px] border border-solid border-[#e9e9e9]">
                        <div className="mt-[6.5px] w-[22.48px] h-[22px] ml-[6.2px] relative">
                            <img
                                className="absolute w-[73.40%] h-[66.67%] top-[16.67%] left-0"
                                alt="Vector"
                                src={vector16.src}
                            />
                        </div>
                    </div>

                    <div className="absolute top-[18px] left-[1435px] w-5 h-5">
                        <img
                            className="absolute w-[73.24%] h-[75.00%] top-[12.50%] left-0"
                            alt="Vector"
                            src={vector17.src}
                        />
                    </div>

                    <p className="absolute top-4 left-[1461px] w-[147px] h-[22px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-black text-[15px] tracking-[0.48px] leading-[22.5px] whitespace-nowrap">
                        +123 ( 456 ) ( 7890 )
                    </p>

                    <p className="absolute top-4 left-[1461px] w-[147px] h-[22px] flex items-center justify-center font-[:'Segoe_UI-Regular',Helvetica] font-normal text-black text-[15px] tracking-[0.48px] leading-[22.5px] whitespace-nowrap">
                        +123 ( 456 ) ( 7890 )
                    </p>

                    <div className="left-[569px] w-11 absolute top-[17px] h-5 flex items-center justify-center font-[:'Poppins-Medium',Helvetica] font-medium text-black text-sm tracking-[0.48px] leading-[21px] whitespace-nowrap">
                        Home
                    </div>

                    <div className="left-[569px] w-11 absolute top-[17px] h-5 flex items-center justify-center font-[:'Poppins-Medium',Helvetica] font-medium text-black text-sm tracking-[0.48px] leading-[21px] whitespace-nowrap">
                        Home
                    </div>

                    <div className="left-[654px] w-[70px] absolute top-[17px] h-5 flex items-center justify-center font-[:'Poppins-Medium',Helvetica] font-medium text-black text-sm tracking-[0.48px] leading-[21px] whitespace-nowrap">
                        Category
                    </div>

                    <div className="left-[654px] w-[70px] absolute top-[17px] h-5 flex items-center justify-center font-[:'Poppins-Medium',Helvetica] font-medium text-black text-sm tracking-[0.48px] leading-[21px] whitespace-nowrap">
                        Category
                    </div>

                    <div className="absolute top-5 left-[729px] w-[17px] h-[15px]">
                        <img
                            className="absolute w-[45.48%] h-[32.33%] top-[33.83%] left-[5.72%]"
                            alt="Vector"
                            src={vector18.src}
                        />
                    </div>

                    <div className="absolute top-5 left-[729px] w-[17px] h-[15px]">
                        <img
                            className="absolute w-[45.48%] h-[32.33%] top-[33.83%] left-[5.72%]"
                            alt="Vector"
                            src={vector19.src}
                        />
                    </div>

                    <div className="left-[787px] w-[66px] absolute top-[17px] h-5 flex items-center justify-center font-[:'Poppins-Medium',Helvetica] font-medium text-black text-sm tracking-[0.48px] leading-[21px] whitespace-nowrap">
                        Products
                    </div>

                    <div className="left-[787px] w-[66px] absolute top-[17px] h-5 flex items-center justify-center font-[:'Poppins-Medium',Helvetica] font-medium text-black text-sm tracking-[0.48px] leading-[21px] whitespace-nowrap">
                        Products
                    </div>

                    <div className="absolute top-5 left-[858px] w-[17px] h-[15px]">
                        <img
                            className="absolute w-[45.48%] h-[32.33%] top-[33.83%] left-[5.72%]"
                            alt="Vector"
                            src={vector20.src}
                        />
                    </div>

                    <div className="absolute top-5 left-[858px] w-[17px] h-[15px]">
                        <img
                            className="absolute w-[45.48%] h-[32.33%] top-[33.83%] left-[5.72%]"
                            alt="Vector"
                            src={vector21.src}
                        />
                    </div>
                </div>

                <div className="ml-[312px] mr-[312px] flex-1 max-h-[86px] relative border-b [border-bottom-style:solid] border-[#e9e9e9]">
                    <div className="absolute h-[calc(100%-41px)] top-5 left-0 w-[115px] flex">
                        <div className="mt-[-18px] w-[196px] h-[82px] -ml-5 relative">
                            <div className="absolute top-[22px] left-[74px] h-[19px] font-[:'Inter-Black',Helvetica] font-black text-2xl flex items-center justify-center text-black tracking-[0.48px] leading-[18.2px] whitespace-nowrap">
                                Foodzy
                            </div>

                            <p className="absolute top-[49px] left-[69px] h-[9px] flex items-center justify-center font-[:'Inter-SemiBold',Helvetica] font-semibold text-[#221f1f] text-xs tracking-[0] leading-[normal] whitespace-nowrap">
                                {" "}
                                A Treasure of Tastes
                            </p>

                            <img
                                className="absolute top-0 left-0 w-[82px] h-[82px] aspect-[1] object-cover"
                                alt="Page"
                                src={page11.src}
                            />
                        </div>
                    </div>

                    <div className="absolute h-[calc(100%-41px)] top-5 left-0 w-[115px] flex">
                        <div className="mt-[-18px] w-[196px] h-[82px] -ml-5 relative">
                            <div className="absolute top-[22px] left-[74px] h-[19px] font-[:'Inter-Black',Helvetica] font-black text-2xl flex items-center justify-center text-black tracking-[0.48px] leading-[18.2px] whitespace-nowrap">
                                Foodzy
                            </div>

                            <p className="absolute top-[49px] left-[69px] h-[9px] flex items-center justify-center font-[:'Inter-SemiBold',Helvetica] font-semibold text-[#221f1f] text-xs tracking-[0] leading-[normal] whitespace-nowrap">
                                {" "}
                                A Treasure of Tastes
                            </p>

                            <img
                                className="absolute top-0 left-0 w-[82px] h-[82px] aspect-[1] object-cover"
                                alt="Page"
                                src={page112.src}
                            />
                        </div>
                    </div>

                    <div className="absolute h-[calc(100%-41px)] top-5 left-[250px] w-[600px]">
                        <div className="absolute top-0 left-0 w-[600px] h-[45px] flex bg-white rounded-[5px] border border-solid border-[#64b496]">
                            <input
                                className="mt-3 h-[19px] mr-44 ml-4 border-[none] [background:none] w-[116.94px] font-[:'Poppins-Regular',Helvetica] font-normal text-[#7a7a7a] text-[13px] tracking-[0] leading-[normal] p-0"
                                placeholder="Search For items..."
                                type="text"
                            />
                        </div>

                        <div className="absolute top-px right-[45px] w-[130px] h-[43px] bg-white border-l [border-left-style:solid] border-[#64b496]">
                            <div className="absolute top-0 left-0 w-[130px] h-[43px] flex items-center justify-end">
                                <div className="h-3 mr-3 w-3 relative">
                                    <img
                                        className="absolute w-[75.00%] h-[37.50%] top-[25.00%] left-[6.25%]"
                                        alt="Vector"
                                        src={vector7.src}
                                    />
                                </div>
                            </div>

                            <div className="absolute w-[calc(100%-49px)] top-[calc(50.00%-10px)] left-[13px] h-5 flex">
                                <div className="flex items-center justify-center mt-[3px] w-[80.56px] h-[13px] font-[:'Segoe_UI-Regular',Helvetica] font-normal text-[#212529] text-[13px] tracking-[0] leading-[19.5px] whitespace-nowrap">
                                    All Categories
                                </div>
                            </div>
                        </div>

                        <div className="absolute h-full top-0 right-0 w-[45px] flex bg-[#f53d32] rounded-[0px_5px_5px_0px]">
                            <div className="mt-[15px] w-[14.48px] h-3.5 ml-[15.2px] relative">
                                <img
                                    className="absolute w-[81.86%] h-[84.67%] top-[7.67%] left-0"
                                    alt="Vector"
                                    src={vector8.src}
                                />
                            </div>
                        </div>

                        <div className="absolute h-full top-0 right-0 w-[45px] flex bg-[#f53d32] rounded-[0px_5px_5px_0px]">
                            <div className="mt-[15px] w-[14.48px] h-3.5 ml-[15.2px] relative">
                                <img
                                    className="absolute w-[81.86%] h-[84.67%] top-[7.67%] left-0"
                                    alt="Vector"
                                    src={vector9.src}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="absolute h-[calc(100%-41px)] top-5 left-[985px] w-[311px]">
                        <div className="absolute h-full top-0 left-[131px] w-[119px] flex">
                            <div className="h-[17px] w-[26.48px] self-center flex">
                                <div className="-mt-0.5 w-[21.48px] h-[21px] relative">
                                    <img
                                        className="absolute w-[81.47%] h-[77.08%] top-[11.42%] left-0"
                                        alt="Vector"
                                        src={vector10.src}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-center mt-[15px] w-[62.44px] h-[15px] ml-0 font-[:'Poppins-Medium',Helvetica] font-medium text-black text-[15px] tracking-[0.48px] leading-[15px] whitespace-nowrap">
                                Wishlist
                            </div>
                        </div>

                        <div className="absolute h-full top-0 left-[131px] w-[119px] flex">
                            <div className="h-[17px] w-[26.48px] self-center flex">
                                <div className="-mt-0.5 w-[21.48px] h-[21px] relative">
                                    <img
                                        className="absolute w-[81.47%] h-[77.08%] top-[11.42%] left-0"
                                        alt="Vector"
                                        src={vector11.src}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-center mt-[15px] w-[62.44px] h-[15px] ml-0 font-[:'Poppins-Medium',Helvetica] font-medium text-black text-[15px] tracking-[0.48px] leading-[15px] whitespace-nowrap">
                                Wishlist
                            </div>
                        </div>

                        <div className="absolute h-full top-0 left-[249px] w-[62px] flex">
                            <div className="h-[17px] w-[26.48px] self-center flex">
                                <div className="-mt-0.5 w-[21.48px] h-[21px] relative">
                                    <img
                                        className="absolute w-[84.40%] h-[87.50%] top-[6.25%] left-0"
                                        alt="Vector"
                                        src={vector12.src}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-center mt-[15px] w-[35.34px] h-[15px] ml-0 font-[:'Poppins-Medium',Helvetica] font-medium text-black text-[15px] tracking-[0.48px] leading-[15px] whitespace-nowrap">
                                Cart
                            </div>
                        </div>

                        <div className="absolute h-full top-0 left-[249px] w-[62px] flex">
                            <div className="h-[17px] w-[26.48px] self-center flex">
                                <div className="-mt-0.5 w-[21.48px] h-[21px] relative">
                                    <img
                                        className="absolute w-[84.40%] h-[87.50%] top-[6.25%] left-0"
                                        alt="Vector"
                                        src={vector13.src}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-center mt-[15px] w-[35.34px] h-[15px] ml-0 font-[:'Poppins-Medium',Helvetica] font-medium text-black text-[15px] tracking-[0.48px] leading-[15px] whitespace-nowrap">
                                Cart
                            </div>
                        </div>

                        <div className="absolute w-[calc(100%-180px)] top-[3px] left-0 h-[39px] flex">
                            <div className="h-[17px] w-[26.48px] self-center ml-2 flex">
                                <div className="-mt-0.5 w-[21.48px] h-[21px] relative">
                                    <img
                                        className="absolute w-[65.18%] h-[87.50%] top-[6.25%] left-0"
                                        alt="Vector"
                                        src={vector14.src}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-center mt-3 w-[66.74px] h-[15px] ml-0 font-[:'Poppins-Medium',Helvetica] font-medium text-black text-[15px] tracking-[0.48px] leading-[15px] whitespace-nowrap">
                                Account
                            </div>
                        </div>

                        <div className="absolute w-[calc(100%-180px)] top-[3px] left-0 h-[39px] flex">
                            <div className="h-[17px] w-[26.48px] self-center ml-2 flex">
                                <div className="-mt-0.5 w-[21.48px] h-[21px] relative">
                                    <img
                                        className="absolute w-[65.18%] h-[87.50%] top-[6.25%] left-0"
                                        alt="Vector"
                                        src={vector15.src}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-center mt-3 w-[66.74px] h-[15px] ml-0 font-[:'Poppins-Medium',Helvetica] font-medium text-black text-[15px] tracking-[0.48px] leading-[15px] whitespace-nowrap">
                                Account
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <footer className="absolute w-full top-[1657px] left-0 h-[513px] bg-[#f7f7f8] border-t [border-top-style:solid] [border-right-style:none] [border-bottom-style:none] [border-left-style:none] border-[#e9e9e9]">
                <div className="absolute top-[101px] left-[calc(50.00%-660px)] w-[1320px] h-[412px]">
                    <div className="absolute w-[calc(100%-24px)] top-[354px] left-3 h-[58px] border-t [border-top-style:solid] border-[#e9e9e9]">
                        <div className="absolute top-[19px] left-[calc(50.00%-124px)] w-[52px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-black text-sm text-center tracking-[0.48px] leading-[16.8px] whitespace-nowrap">
                            © 2025
                        </div>

                        <p className="absolute top-5 left-[calc(50.00%-68px)] w-[197px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-transparent text-sm text-center tracking-[0.48px] leading-[16.8px] whitespace-nowrap">
                            <span className="text-[#f53d32] tracking-[0.07px]">foodzy</span>

                            <span className="text-black tracking-[0.07px]">
                                , All rights reserved.
                            </span>
                        </p>

                        <p className="absolute top-5 left-[calc(50.00%-68px)] w-[197px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-transparent text-sm text-center tracking-[0.48px] leading-[16.8px] whitespace-nowrap">
                            <span className="text-[#f53d32] tracking-[0.07px]">foodzy</span>

                            <span className="text-black tracking-[0.07px]">
                                , All rights reserved.
                            </span>
                        </p>
                    </div>

                    <img
                        className="right-[-85px] bottom-5 w-[120px] absolute h-[60px]"
                        alt="Before"
                        src={before.src}
                    />

                    <div className="absolute w-[calc(100%-880px)] h-[calc(100%-158px)] top-0 left-0">
                        <p className="absolute top-[47px] left-3 w-[395px] h-11 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0.48px] leading-[24.5px]">
                            <span className="tracking-[0.07px]">
                                FoodTrove is the biggest market of grocery products. Get your
                                daily needs from our store.
                            </span>
                        </p>

                        <p className="absolute top-[121px] left-[42px] w-[350px] h-[46px] flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px]">
                            51 Green St.Huntington ohaio beach ontario, NY
                            <br />
                            11746 KY 4783, USA.
                        </p>

                        <div className="absolute top-[120px] left-3 w-5 h-6">
                            <img
                                className="absolute w-[73.53%] h-[75.75%] top-[12.11%] left-0"
                                alt="Vector"
                                src={vector22.src}
                            />
                        </div>

                        <div className="absolute top-[185px] left-[42px] w-[158px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                            example@email.com
                        </div>

                        <div className="absolute top-[185px] left-[42px] w-[158px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                            example@email.com
                        </div>

                        <div className="absolute top-[184px] left-3 w-5 h-6">
                            <img
                                className="absolute w-[89.87%] h-[62.75%] top-[18.63%] left-0"
                                alt="Vector"
                                src={vector23.src}
                            />
                        </div>

                        <div className="absolute top-[223px] left-[42px] w-[121px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                            +91 123 4567890
                        </div>

                        <div className="absolute top-[223px] left-[42px] w-[121px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                            +91 123 4567890
                        </div>

                        <div className="absolute top-[222px] left-3 w-5 h-6">
                            <img
                                className="absolute w-[73.53%] h-[62.75%] top-[18.63%] left-0"
                                alt="Vector"
                                src={vector24.src}
                            />
                        </div>

                        <div className="absolute top-[-18px] left-[-13px] w-[65px] h-[65px]" />

                        <div className="absolute top-3 left-12 w-[106px] h-[29px] flex flex-col gap-[7px]">
                            <div className="ml-[5px] w-[97px] h-[15px] font-[:'Arial-Bold',Helvetica] font-bold text-lg flex items-center justify-center text-black tracking-[0.48px] leading-[18.2px] whitespace-nowrap">
                                Foodzy
                            </div>

                            <p className="flex items-center justify-center w-[102px] h-[7px] font-[:'Inter-SemiBold',Helvetica] font-semibold text-[#808080] text-[10px] tracking-[0] leading-[normal] whitespace-nowrap">
                                {" "}
                                A Treasure of Tastes
                            </p>
                        </div>

                        <img
                            className="absolute top-0.5 left-[7px] w-10 h-10 aspect-[1] object-cover"
                            alt="Page"
                            src={page113.src}
                        />
                    </div>

                    <div className="left-[452px] w-[86px] absolute top-px h-5 flex items-center justify-center font-[:'Arial-Bold',Helvetica] font-bold text-black text-lg tracking-[0.48px] leading-[23.4px] whitespace-nowrap">
                        Company
                    </div>

                    <div className="absolute top-[41px] left-[452px] w-[67px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        About Us
                    </div>

                    <div className="absolute top-[41px] left-[452px] w-[67px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        About Us
                    </div>

                    <div className="absolute top-[79px] left-[452px] w-[150px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Delivery Information
                    </div>

                    <div className="absolute top-[79px] left-[452px] w-[150px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Delivery Information
                    </div>

                    <div className="absolute top-[117px] left-[452px] w-[102px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Privacy Policy
                    </div>

                    <div className="absolute top-[117px] left-[452px] w-[102px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Privacy Policy
                    </div>

                    <div className="absolute top-[155px] left-[452px] w-[145px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Terms &amp; Conditions
                    </div>

                    <div className="absolute top-[155px] left-[452px] w-[145px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Terms &amp; Conditions
                    </div>

                    <div className="absolute top-[193px] left-[452px] w-20 h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        contact Us
                    </div>

                    <div className="absolute top-[193px] left-[452px] w-20 h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        contact Us
                    </div>

                    <div className="absolute top-[231px] left-[452px] w-[114px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Support Center
                    </div>

                    <div className="absolute top-[231px] left-[452px] w-[114px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Support Center
                    </div>

                    <div className="left-[672px] w-[82px] absolute top-px h-5 flex items-center justify-center font-[:'Arial-Bold',Helvetica] font-bold text-black text-lg tracking-[0.48px] leading-[23.4px] whitespace-nowrap">
                        Category
                    </div>

                    <div className="absolute top-[41px] left-[672px] w-[108px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Dairy &amp; Bakery
                    </div>

                    <div className="absolute top-[41px] left-[672px] w-[108px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Dairy &amp; Bakery
                    </div>

                    <div className="absolute top-[79px] left-[672px] w-[136px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Fruits &amp; Vegetable
                    </div>

                    <div className="absolute top-[79px] left-[672px] w-[136px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Fruits &amp; Vegetable
                    </div>

                    <div className="absolute top-[117px] left-[672px] w-[105px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Snack &amp; Spice
                    </div>

                    <div className="absolute top-[117px] left-[672px] w-[105px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Snack &amp; Spice
                    </div>

                    <div className="absolute top-[155px] left-[672px] w-[104px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Juice &amp; Drinks
                    </div>

                    <div className="absolute top-[155px] left-[672px] w-[104px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Juice &amp; Drinks
                    </div>

                    <div className="absolute top-[193px] left-[672px] w-[117px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Chicken &amp; Meat
                    </div>

                    <div className="absolute top-[193px] left-[672px] w-[117px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Chicken &amp; Meat
                    </div>

                    <div className="absolute top-[231px] left-[672px] w-[72px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Fast Food
                    </div>

                    <div className="absolute top-[231px] left-[672px] w-[72px] h-5 flex items-center justify-center font-[:'Poppins-Regular',Helvetica] font-normal text-[#777777] text-sm tracking-[0.48px] leading-[26px] whitespace-nowrap">
                        Fast Food
                    </div>

                    <div className="absolute top-px left-[892px] w-[232px] h-5 flex items-center justify-center font-[:'Arial-Bold',Helvetica] font-bold text-black text-lg tracking-[0.48px] leading-[23.4px] whitespace-nowrap">
                        Subscribe Our Newsletter
                    </div>

                    <div className="w-[calc(100%-904px)] top-[38px] left-[892px] h-11 bg-white absolute flex rounded-[5px] border border-solid border-[#e9e9e9]">
                        <div className="mt-[13.5px] h-[21px] mr-4 ml-4 flex-1 flex">
                            <div className="flex items-center justify-center w-[93.5px] h-5 font-[:'Poppins-Regular',Helvetica] font-normal text-[#7a7a7a] text-sm tracking-[0] leading-[normal]">
                                Search here...
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-[50px] left-[1272px] w-[21px] h-[21px]">
                        <img
                            className="absolute w-[82.31%] h-[84.12%] top-[7.92%] left-0"
                            alt="Vector"
                            src={vector25.src}
                        />
                    </div>

                    <div className="absolute top-[50px] left-[1272px] w-[21px] h-[21px]">
                        <img
                            className="absolute w-[82.31%] h-[84.12%] top-[7.92%] left-0"
                            alt="Vector"
                            src={vector26.src}
                        />
                    </div>

                    <div className="absolute top-[106px] left-[892px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[42.55%] h-[75.00%] top-[12.50%] left-0"
                                alt="Vector"
                                src={vector27.src}
                            />
                        </div>
                    </div>

                    <div className="absolute top-[106px] left-[892px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[42.55%] h-[75.00%] top-[12.50%] left-0"
                                alt="Vector"
                                src={vector28.src}
                            />
                        </div>
                    </div>

                    <div className="left-[931px] absolute top-[106px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[89.15%] h-[83.33%] top-[8.33%] left-0"
                                alt="Vector"
                                src={vector29.src}
                            />
                        </div>
                    </div>

                    <div className="left-[931px] absolute top-[106px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[89.15%] h-[83.33%] top-[8.33%] left-0"
                                alt="Vector"
                                src={vector30.src}
                            />
                        </div>
                    </div>

                    <div className="left-[970px] absolute top-[106px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[81.05%] h-[83.33%] top-[8.33%] left-0"
                                alt="Vector"
                                src={vector31.src}
                            />
                        </div>
                    </div>

                    <div className="left-[970px] absolute top-[106px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[81.05%] h-[83.33%] top-[8.33%] left-0"
                                alt="Vector"
                                src={vector32.src}
                            />
                        </div>
                    </div>

                    <div className="left-[1009px] absolute top-[106px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[81.05%] h-[83.33%] top-[8.33%] left-0"
                                alt="Vector"
                                src={vector33.src}
                            />
                        </div>
                    </div>

                    <div className="left-[1009px] absolute top-[106px] w-[35px] h-[35px] flex bg-white rounded-[5px] border border-solid border-[#e1dfdf]">
                        <div className="mt-[9px] w-[17.48px] h-[17px] ml-[8.8px] relative">
                            <img
                                className="absolute w-[81.05%] h-[83.33%] top-[8.33%] left-0"
                                alt="Vector"
                                src={vector34.src}
                            />
                        </div>
                    </div>

                    <div className="absolute top-[165px] left-[calc(50.00%+232px)] w-[416px] h-[74px] overflow-hidden">
                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-0 rounded-[5px] bg-[url(/18-1-jpg.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-0 rounded-[5px] bg-[url(/18-1-jpg-2.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[86px] rounded-[5px] bg-[url(/18-2-jpg.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[86px] rounded-[5px] bg-[url(/18-2-jpg-2.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[171px] rounded-[5px] bg-[url(/18-3-jpg.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[171px] rounded-[5px] bg-[url(/18-3-jpg-2.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[257px] rounded-[5px] bg-[url(/18-4-jpg.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[257px] rounded-[5px] bg-[url(/18-4-jpg-2.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[342px] rounded-[5px] bg-[url(/18-5-jpg.png)] bg-cover bg-position-[50%_50%]" />

                        <div className="absolute w-[calc(100%-342px)] h-full top-0 left-[342px] rounded-[5px] bg-[url(/18-5-jpg-2.png)] bg-cover bg-position-[50%_50%]" />
                    </div>
                </div>

                <img
                    className="-top-6 right-[100px] w-[70px] absolute h-[60px]"
                    alt="Before"
                    src={before2.src}
                />

                <img
                    className="absolute top-[201px] -left-2.5 w-[60px] h-[60px]"
                    alt="After"
                    src={after.src}
                />
            </footer>
        </div>
    );
}
