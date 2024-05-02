import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for programmatic navigation
import '../css/MyBookings.css';
import Header from '../components/Header';

function MyBookings() {
    const navigate = useNavigate();  // Hook for navigation
    // Sample data for bookings
    const bookings = [
        { booking_id: 1, bike_id: "21", booking_date: "2024-04-01", starttime: "14:00", endtime: "15:00", duration: "1 hour", rent: 15 },
        { booking_id: 2, bike_id: "24", booking_date: "2024-04-02", starttime: "10:00", endtime: "11:00", duration: "1 hour", rent: 15 },
        { booking_id: 3, bike_id: "11", booking_date: "2024-04-03", starttime: "12:00", endtime: "15:00", duration: "3 hours", rent: 40 },
    ];

    // Function to handle review link click, navigates to ReviewPage
    const handleReview = (booking) => {
        const userId = sessionStorage.getItem('userId');
        navigate(`/customer/reviews`, { state: { bike_id: booking.bike_id, userId: userId } });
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
                        <th>Review</th>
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
                            <td>
                                <a href="#" onClick={() => handleReview(booking)}>Review Ride</a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default MyBookings;
