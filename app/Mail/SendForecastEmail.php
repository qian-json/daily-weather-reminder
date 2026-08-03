<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Support\Facades\Log;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SendForecastEmail extends Mailable
{
    use Queueable, SerializesModels;
    
    public $forecastData;
    public $userInfo;

    /**
     * Create a new message instance.
     */
    public function __construct($forecastData, $user)
    {

        Log::info('Parameters received in SendForecastEmail.php:', ['forecastData' => $forecastData, 'user' => $user]);

        $this->forecastData = $forecastData;
        $this->userInfo = $user;

    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {

        $subject = $this->userInfo['name'] . "'s Weather Reminder";
    
    return $this->subject($subject)
                ->view('emails.forecast')
                ->with([
                    'subject' => $subject,
                    'period1' => $this->forecastData['period1'],
                    'period2'=>$this->forecastData['period2'],
                    'temperatureRange'=>$this->forecastData['temperatureRange'],
                    'userInfo'=>$this->userInfo,
                ]);
    }

    // /**
    //  * Get the message envelope.
    //  */
    // public function envelope(): Envelope
    // {
    //     return new Envelope(
    //         subject: 'Send Email',
    //     );
    // }

    // /**
    //  * Get the message content definition.
    //  */
    // public function content(): Content
    // {
    //     return new Content(
    //         view: 'view.name',
    //     );
    // }

    // /**
    //  * Get the attachments for the message.
    //  *
    //  * @return array<int, \Illuminate\Mail\Mailables\Attachment>
    //  */
    // public function attachments(): array
    // {
    //     return [];
    // }
}
