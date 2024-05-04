import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for programmatic navigation
import '../css/MyBookings.css';
import Header from '../components/Header';
import StopRideModal from './StopRideModal';

function MyBookings() {
    const [showStopModal, setShowStopModal] = useState(false); // Corrected variable name
    const navigate = useNavigate(); 

    // Sample data for bookings
    const bookings = [
        { booking_id: 1, bike_id: "21", booking_date: "2024-04-01", starttime: "14:00", endtime: "15:00", duration: "1 hr", status: "Completed", rent: 15 },
        { booking_id: 2, bike_id: "24", booking_date: "2024-04-02", starttime: "10:00", endtime: "11:00", duration: "1 hr", status: "Completed", rent: 15 },
        { booking_id: 3, bike_id: "11", booking_date: "2024-04-03", starttime: "12:00", endtime: "15:00", duration: "3 hr", status: "Completed", rent: 40 },
        { booking_id: 4, bike_id: "14", booking_date: "2024-05-04", starttime: "12:00", endtime: "", duration: "1 hr", status: "On-going", rent: 10 }
    ];

    const handleReview = (booking) => {
        const userId = sessionStorage.getItem('userId');
        navigate(`/customer/reviews`, { state: { bike_id: booking.bike_id, userId: userId } });
    };

    const handleConfirmStopRide = () => {
        setShowStopModal(false);
        // Implement stopping the ride here later
    };

    const handleCancelStopRide = () => {
        setShowStopModal(false);
    };

    const handleStopRide = (e, bookingId) => {
        e.preventDefault();
        console.log("Stopping ride for booking:", bookingId);
        // Additional logic here
        setShowStopModal(true);
    };
    

    return (
        <div>
            <Header />
            <h1>My Bookings</h1>
            <table>
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Bike ID</th>
                        <th>Date</th>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Duration</th>
                        <th>Rent</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map(booking => (
                        <tr key={booking.booking_id}>
                            <td>{booking.booking_id}</td>
                            <td>{booking.bike_id}</td>
                            <td>{booking.booking_date}</td>
                            <td>{booking.starttime}</td>
                            <td>{booking.endtime}</td>
                            <td>{booking.duration}</td>
                            <td>GBP {booking.rent}</td>
                            <td>{booking.status}</td>
                            <td>{booking.status === 'Completed' ? (
                                    <a href="#" onClick={(e) => {
                                        e.preventDefault();
                                        handleReview(booking);
                                    }}>Review Ride</a>
                                ) : (
                                    <a href="#" onClick={(e) => {
                                        e.preventDefault();
                                        handleStopRide(e, booking.booking_id);
                                    }}>Stop Ride</a>
                                )}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <StopRideModal
                isVisible={showStopModal}
                message="Are you sure you want to Stop the Ride?"
                onConfirm={handleConfirmStopRide}
                onCancel={handleCancelStopRide}
            />
        </div>
    );
}

export default MyBookings;
