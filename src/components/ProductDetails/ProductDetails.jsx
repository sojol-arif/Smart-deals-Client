import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { useRef } from 'react';
import Swal from 'sweetalert2';

const ProductDetails = () => {
    const { _id: productId } = useLoaderData();
    const bidModalRef = useRef(null);

    const [bids, setBids] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${productId}`)
            .then(res => res.json())
            .then(data => {
                console.log('Bids for this product', data);
                const d= data;
                d.sort((a,b) => b.bid_price - a.bid_price)
                setBids(d);
            })
    }, [productId]);

    const handleBidModalOpen = () => {
        bidModalRef.current.showModal();
    }

    const handleSubmit = (e) => {
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(name, email, bid);
        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            bid_price: bid,
            status: 'pending'
        }

        fetch('http://localhost:3000/bids', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
        .then(res => res.json())
        .then(data => {
            if (data.insertedId) {
                bidModalRef.current.close();
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Your work has been saved",
                    showConfirmButton: false,
                    timer: 1500
                });
                newBid._id = data.insertedId;
                const newBids = [...bids, newBid]
                newBids.sort((a,b) => b.bid_price - a.bid_price);
                console.log(newBids);
                setBids(newBids);
                console.log(data);
            }
        })
    }

    return (
        <div className='max-w-[1200px] mx-auto py-15'>
            {/* Product Info */}
            <div className='flex'>
                <div>

                </div>
                <div>
                    <button onClick={handleBidModalOpen} className="btn btn-primary">I want to buy This</button>
                    {/* Open the modal using document.getElementById('ID').showModal() method */}
                    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Hello!</h3>
                            <p className="py-4">Press ESC key or click the button below to close</p>
                            <div className="modal-action">
                                <form method="dialog" className='w-full' onSubmit={handleSubmit}>

                                    <fieldset className="fieldset">
                                        {/* Email */}
                                        <label className="label">Email</label>
                                        <input type="email" className="input" name="email" placeholder="Email" />
                                        {/* Name */}
                                        <label className="label">Name</label>
                                        <input type="text" name="name" className="input" placeholder="Name" />
                                        {/* Bid */}
                                        <label className="label">Bids</label>
                                        <input type="text" className="input" name='bid' placeholder="Bid" />
                                        <button className="btn btn-neutral mt-4">Submit</button>
                                    </fieldset>

                                </form>
                            </div>
                            <button className='btn btn-secondary' onClick={() => bidModalRef.current.close()}>Close</button>
                        </div>
                    </dialog>
                </div>
            </div>
            {/* Bids for Product */}
            <div>
                <div className="overflow-x-auto">
                    <h3>Bid for this product: {bids.length}</h3>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>SL No.</th>
                                <th>Buyer Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {bids.map((bid, index) => (
                                <tr key={bid.product}>
                                    <td>{index + 1}</td>
                                    <td>{bid.buyer_email}</td>
                                    <td>{bid.bid_price}</td>
                                    <td>Details</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;