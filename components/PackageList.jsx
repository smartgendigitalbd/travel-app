"use client"


import "./PackageList.css"
import { useState } from "react";

export default function PackageList({heading}) {



    return(
        <div className="package-list flex">
            <main>
                <section className="package-info flex">
                    <h1>{heading}</h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Excepturi minima ad quam, odit veniam commodi voluptas veritatis libero laboriosam accusamus saepe tempore facere ea! Quod tempora ipsam veritatis! Aliquid, error?
                    
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Excepturi minima ad quam, odit veniam commodi voluptas veritatis libero laboriosam accusamus saepe tempore facere ea! Quod tempora ipsam veritatis! Aliquid, error?
                    
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Excepturi minima ad quam, odit veniam commodi voluptas veritatis libero laboriosam accusamus saepe tempore facere ea! Quod tempora ipsam veritatis! Aliquid, error?
                    </p>
                </section>
                <section className="package-grid grid">
                    <div className="card">
                        <img src="/images/hajj-1.jpg" alt="image" />
                        <h2>30 days cheap hajj package from Bangladesh</h2>
                        <p className="price">Price: 200000 /Person</p>
                        <p className="days">30 Days</p>
                        <button>View Details</button>
                    </div>
                    <div className="card">
                        <img src="/images/hajj-2.jpg" alt="image" />
                        <h2>30 days cheap hajj package from Bangladesh</h2>
                        <p className="price">Price: 200000 /Person</p>
                        <p className="days">30 Days</p>
                        <button>View Details</button>
                    </div>
                    <div className="card">
                        <img src="/images/hajj-3.jpg" alt="image" />
                        <h2>30 days cheap hajj package from Bangladesh</h2>
                        <p className="price">Price: 200000 /Person</p>
                        <p className="days">30 Days</p>
                        <button>View Details</button>
                    </div>
                </section>
            </main>
        </div>
    )
}