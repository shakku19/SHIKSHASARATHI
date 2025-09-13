import React from 'react';
import Navbar from '../../components/Navbar';
import FeatureCard from '../../components/FeatureCard';
import './CareerGuideLanding.css';

const CareerGuideLanding = () => {
  return React.createElement(
    'div',
    { className: 'background' },
    React.createElement(Navbar, null),
    React.createElement(
      'div',
      { className: 'centerSection' },
      React.createElement(
        'div',
        { className: 'badge' },
        'Your Career Journey Starts Here'
      ),
      React.createElement(
        'h1',
        { className: 'heading' },
        'Find Your Perfect Academic Path'
      ),
      React.createElement(
        'p',
        { className: 'subHeading' },
        'Discover the right course, college, and career path with our AI-powered guidance platform. Make informed decisions about your future with personalized recommendations.'
      ),
      React.createElement(
        'div',
        { className: 'buttonGroup' },
        React.createElement(
          'button',
          { className: 'primaryButton' },
          'Start Your Journey'
        ),
        React.createElement(
          'button',
          { className: 'secondaryButton' },
          'Explore Courses'
        )
      ),
      React.createElement(
        'div',
        { className: 'featureGrid' },
        React.createElement(FeatureCard, {
          title: 'Aptitude Testing',
          desc: 'Discover your strengths and interests'
        }),
        React.createElement(FeatureCard, {
          title: 'Course Mapping',
          desc: 'Visualize career paths for each degree'
        }),
        React.createElement(FeatureCard, {
          title: 'College Directory',
          desc: 'Find government colleges near you'
        }),
        React.createElement(FeatureCard, {
          title: 'Timeline Tracker',
          desc: 'Never miss important deadlines'
        })
      )
    )
  );
};

export default CareerGuideLanding;
