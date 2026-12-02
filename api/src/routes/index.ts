import { Router } from "express";
import { trainRouter } from "../modules/train/train.route";
import { availabilityRouter } from "../modules/availability/availability.route";
import { paymentRouter } from "../modules/payment/payment.routes";

const router = Router();

router.use('/trains', trainRouter);
router.use('availability', availabilityRouter);
router.use('/payments', paymentRouter);


export default router;