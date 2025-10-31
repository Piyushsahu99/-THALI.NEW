"""
Notification System Utilities

This module provides utilities for sending notifications via email, SMS, and push notifications.
"""

import os
from typing import Dict, List, Optional
from datetime import datetime


class NotificationManager:
    """Manager for sending notifications"""
    
    def __init__(self):
        self.email_enabled = bool(os.getenv("SENDGRID_API_KEY"))
        self.sms_enabled = bool(os.getenv("TWILIO_ACCOUNT_SID"))
    
    async def send_email(
        self,
        to_email: str,
        subject: str,
        content: str,
        html_content: Optional[str] = None
    ) -> Dict:
        """
        Send email notification
        
        Args:
            to_email: Recipient email address
            subject: Email subject
            content: Plain text content
            html_content: Optional HTML content
            
        Returns:
            Send status
        """
        if not self.email_enabled:
            return {"error": "Email service not configured"}
        
        # In production, use SendGrid or similar
        # from sendgrid import SendGridAPIClient
        # from sendgrid.helpers.mail import Mail
        # 
        # message = Mail(
        #     from_email='noreply@aitd.events',
        #     to_emails=to_email,
        #     subject=subject,
        #     plain_text_content=content,
        #     html_content=html_content
        # )
        # sg = SendGridAPIClient(os.getenv('SENDGRID_API_KEY'))
        # response = sg.send(message)
        
        return {
            "status": "sent",
            "to": to_email,
            "subject": subject,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def send_sms(self, to_phone: str, message: str) -> Dict:
        """
        Send SMS notification
        
        Args:
            to_phone: Recipient phone number
            message: SMS message content
            
        Returns:
            Send status
        """
        if not self.sms_enabled:
            return {"error": "SMS service not configured"}
        
        # In production, use Twilio
        # from twilio.rest import Client
        # 
        # client = Client(
        #     os.getenv('TWILIO_ACCOUNT_SID'),
        #     os.getenv('TWILIO_AUTH_TOKEN')
        # )
        # message = client.messages.create(
        #     body=message,
        #     from_=os.getenv('TWILIO_PHONE_NUMBER'),
        #     to=to_phone
        # )
        
        return {
            "status": "sent",
            "to": to_phone,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def send_push_notification(
        self,
        user_id: str,
        title: str,
        body: str,
        data: Optional[Dict] = None
    ) -> Dict:
        """
        Send push notification
        
        Args:
            user_id: User ID to send notification to
            title: Notification title
            body: Notification body
            data: Optional additional data
            
        Returns:
            Send status
        """
        # In production, use Firebase Cloud Messaging
        # from firebase_admin import messaging
        # 
        # message = messaging.Message(
        #     notification=messaging.Notification(
        #         title=title,
        #         body=body,
        #     ),
        #     data=data or {},
        #     token=user_token,
        # )
        # response = messaging.send(message)
        
        return {
            "status": "sent",
            "user_id": user_id,
            "title": title,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def send_event_reminder(
        self,
        user_email: str,
        event_title: str,
        event_deadline: str,
        event_url: str
    ) -> Dict:
        """
        Send event deadline reminder
        
        Args:
            user_email: User's email
            event_title: Event title
            event_deadline: Event deadline
            event_url: Event URL
            
        Returns:
            Send status
        """
        subject = f"Reminder: {event_title} deadline approaching"
        content = f"""
Hi there!

This is a reminder that the deadline for {event_title} is approaching.

Deadline: {event_deadline}
Event URL: {event_url}

Don't miss out on this opportunity!

Best regards,
AITD.Events Team
"""
        
        html_content = f"""
<html>
<body style="font-family: Arial, sans-serif;">
    <h2>Event Deadline Reminder</h2>
    <p>Hi there!</p>
    <p>This is a reminder that the deadline for <strong>{event_title}</strong> is approaching.</p>
    <p><strong>Deadline:</strong> {event_deadline}</p>
    <p><a href="{event_url}" style="background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Event</a></p>
    <p>Don't miss out on this opportunity!</p>
    <p>Best regards,<br>AITD.Events Team</p>
</body>
</html>
"""
        
        return await self.send_email(user_email, subject, content, html_content)
    
    async def send_weekly_digest(
        self,
        user_email: str,
        events: List[Dict]
    ) -> Dict:
        """
        Send weekly events digest
        
        Args:
            user_email: User's email
            events: List of events to include
            
        Returns:
            Send status
        """
        subject = "Your Weekly Events Digest - AITD.Events"
        
        events_text = "\n\n".join([
            f"• {event['title']}\n  Deadline: {event['deadline']}\n  {event['url']}"
            for event in events
        ])
        
        content = f"""
Hi there!

Here are this week's top events curated for you:

{events_text}

Visit AITD.Events for more opportunities!

Best regards,
AITD.Events Team
"""
        
        # Build HTML version
        events_html = "".join([
            f"""
            <div style="margin-bottom: 20px; padding: 15px; border-left: 4px solid #4F46E5;">
                <h3 style="margin: 0 0 10px 0;">{event['title']}</h3>
                <p style="margin: 5px 0;"><strong>Deadline:</strong> {event['deadline']}</p>
                <p style="margin: 5px 0;"><strong>Prize:</strong> {event.get('prize', 'N/A')}</p>
                <a href="{event['url']}" style="color: #4F46E5;">View Details →</a>
            </div>
            """
            for event in events
        ])
        
        html_content = f"""
<html>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <h1 style="color: #4F46E5;">Your Weekly Events Digest</h1>
    <p>Hi there!</p>
    <p>Here are this week's top events curated for you:</p>
    {events_html}
    <p style="margin-top: 30px;">
        <a href="https://aitd.events" style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">Visit AITD.Events</a>
    </p>
    <p style="color: #666; font-size: 12px; margin-top: 30px;">
        You're receiving this because you subscribed to AITD.Events updates.
    </p>
</body>
</html>
"""
        
        return await self.send_email(user_email, subject, content, html_content)


# Singleton instance
notification_manager = NotificationManager()
