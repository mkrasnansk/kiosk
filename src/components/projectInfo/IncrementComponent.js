"use client";
import { decrement, increment } from "@/store/features/counterSlice";
import React from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";

const CounterResult = () => {
  const countSate = useSelector((state) => state.counter.value);
  return (
    <Row>
      <Col xs={12} className="text-center display-1">
        {countSate}
      </Col>
    </Row>
  );
};

export const IncrementComponent = () => {
  const dispatch = useDispatch();
  const handlePlus = () => dispatch(increment());
  const handleMinus = () => dispatch(decrement());
 
  return (
    <Row className="columns-1 ">
      <Col className="text-center text-danger" xs={12}>
        Redux counter example
      </Col>
      <Row>
        <Col xs={6} className="text-end">
          <Button type="button" onClick={handlePlus}>
            +
          </Button>
        </Col>
        <Col xs={6}>
          <Button type="button" onClick={handleMinus}>
            -
          </Button>
        </Col>
      </Row>
      <CounterResult />
      <div className="border-bottom"></div>
    </Row>
  );
};
//EXAMPLE
//EXAMPLE
//EXAMPLE
//EXAMPLE
//EXAMPLE
//EXAMPLE
//EXAMPLE
