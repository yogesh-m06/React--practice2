import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { CardFooter } from "react-bootstrap";
import Usefetch from "./Usefetch";

const Produatlist = () => {
  // const [product, setProduct] = useState([]);
  // const [error, setError] = useState("");
  // const [isloading, setIsloading] = useState(true);

  // useEffect(() => {
  //   fetch("http://localhost:5000/products", {
  //     method: "GET",
  //   })
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("Failed to fetch products");
  //       }
  //       return response.json();
  //     })
  //     .then((data) => {
  //       setProduct(data);
  //     })
  //     .catch((error) => {
  //       setError(error.message);
  //     })
  //     .finally(() => {
  //       setIsloading(false);
  //     });
  // }, []);
  let {product,error,isloading} = Usefetch("http://localhost:5000/products")

  if (isloading) {
    return (
      <div>
        {" "}
        <h1>Loading...</h1>;
      </div>
    );
  } else {
    return (
      <div>
        <h1>Product List</h1>
        {product.length !== 0 && (
          <section className="products">
            {product.map((item) => (
              <Card
                key={item.id}
                style={{ width: "18rem" }}
                className="product1"
              >
                <center>
                  <Card.Img
                    variant="top"
                    src={item.image}
                    style={{ width: "9rem", height: "12rem" }}
                  />
                </center>

                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>

                  <Card.Text style={{ overflow: "auto", height: "200px" }}>
                    {item.description}
                  </Card.Text>
                </Card.Body>

                <CardFooter
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Card.Text>${item.price}</Card.Text>

                  <Button variant="primary">Add to Cart</Button>
                </CardFooter>
              </Card>
            ))}
          </section>
        )}
        {error && <p>{error}</p>}
      </div>
    );
  }
};
export default Produatlist;
