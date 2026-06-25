"use client"

const titans = [
    {
        name: "Human",
        height: "1.7m",
        image: "/titans/human.png",
        size: 70,
    },
    {
        name: "Pure Titan",
        height: "4m",
        image: "/titans/pure-titan.png",
        size: 140,
    },
    {
        name: "Armored Titan",
        height: "15m",
        image: "/titans/armored-titan.png",
        size: 200,
    },
    {
        name: "Female Titan",
        height: "14m",
        image: "/titans/female-titan.png",
        size: 280,
    },
    {
        name: "Beast Titan",
        height: "17m",
        image: "/titans/beast-titan.png",
        size: 350,
    },
    {
        name: "Colossal Titan",
        height: "60m",
        image: "/titans/colossal-titan.png",
        size: 800,
    },
]

export default function TitanComparison() {
    return (
        <section className="titan-section">
            <h2>TITAN SIZE COMPARISON</h2>

            <div className="titans-row">
                {titans.map((titan, index) => (
                    <div
                        className="titan-card"
                        data-index={index}
                        key={titan.name}
                    >
                        <div style={{ display: "flex", justifyContent: "center", gap: "20px", alignItems: "end" }}>
                            <div
                                className="titan-image"
                                style={{
                                    height: `${titan.size}px`
                                }}
                            >
                                <img src={titan.image} alt={titan.name} />
                            </div>
                            <div
                                className="height-marker"
                                style={{
                                    height: titan.name === "Colossal Titan" ? "460px" : `${titan.size}px`
                                }}
                            ></div>
                        </div>
                        <h3>{titan.name}</h3>

                        <p>{titan.height}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}