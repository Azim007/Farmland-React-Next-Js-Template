'use client';
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from 'react';
import FullHeightWrapper from '@/components/elements/FullHeightWrapper';

// Countdown hook
const useCountdown = (targetDate: Date) => {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
        });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0'),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};

export default function ComingSoon() {
  const countdown = useCountdown(new Date('2026-09-18T00:00:00'));

  return (
    <FullHeightWrapper className="coming-soon-page full-height">

        <div className="coming-soon-page__bg"
            style={{ backgroundImage: "url(/assets/images/backgrounds/coming-soon__bg.jpg)" }}>
        </div>

        <div className="coming-soon-page__content">
                <div className="coming-soon-page__content-inner">
                    <div className="coming-soon-page__logo">
                        <Link href="/">
                            <Image src="/assets/images/resources/logo-2.png" alt="Logo" width={165} height={175} priority />
                        </Link>
                    </div>
                    <div className="coming-soon-page__big-title">
                        <h2>Coming Soon</h2>
                    </div>
                    <div className="coming-soon-page__sub-title">
                        <h3>Strawberry Picking Season Starts in June</h3>
                    </div>
                    <div className="coming-soon-page__text text-center">
                        <p>Experience the joy of strawberry picking as the season begins in June. Enjoy fresh,
                            sun-ripened berries straight from the field, <br />perfect for delicious treats, family
                            fun,
                            and unforgettable summer memories with loved ones.</p>
                    </div>
                    <div className="timer-box clearfix">
                        <div className="countdown-timer">
                            <div className="default-coundown">
                                <div className="box">
                                    <ul className="countdown time-countdown-two">
                                        <li>
                                            <div className="box">
                                                <span className="days">{countdown.days}</span>
                                                <span className="timeRef">Days</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="box">
                                                <span className="hours">{countdown.hours}</span>
                                                <span className="timeRef clr-1">Hours</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="box">
                                                <span className="minutes">{countdown.minutes}</span>
                                                <span className="timeRef clr-2">Minutes</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="box">
                                                <span className="seconds">{countdown.seconds}</span>
                                                <span className="timeRef clr-3">Seconds</span>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="coming-soon-page__bottom">
                        <div className="coming-soon-page__menu">
                            <ul className="clearfix">
                                <li><a href="index.html">Home</a></li>
                                <li className="icon"><i className="icon-arrow-down-sign-to-navigate"></i></li>
                                <li className="active">Coming Soon</li>
                            </ul>
                        </div>
                        <div className="subscribe-box-style1">
                            <div className="inner-title">
                                <h3>Get Notified When The Event Starts.</h3>
                            </div>
                            <form className="subscribe-form" action="#">
                                <div className="input-box">
                                    <div className="icon">
                                        <i className="icon-mail"></i>
                                    </div>
                                    <input placeholder="email add..." type="email" />
                                </div>
                                <div className="btn-box">
                                    <button className="btn-one">
                                        <i className="icon-arrow"></i>
                                        <span className="txt">Subscribe</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>

    </FullHeightWrapper>
  );
}
