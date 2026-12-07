// Functions the page provides (see dialog.js). Example use inside a choice: ~ unlock("page-key")
// (only pages marked locked:true in site.js can be unlocked; none are at the moment).
EXTERNAL unlock(page)

VAR courage = 0
VAR has_torch = false

// Choice tags: "#default" auto-selects that choice after 5 seconds; "#default:3" after 3.
-> start

=== start ===
Hi there ... I didn't expect anyone to actually come here and read this, so i technically didn't prepare anything, but ... i can make it work. 
* [Say nothing]
    ...
    -> response_to_first_silence
+ Don't worry about it, I'm just trying to figure out if you're a good fit for our team. I don't have time to test this demo extensively anyway.
    If you could be so kind and tell me a bit about who you are, what made you apply to the position as an RPG Designer here at Larian and why you think you would be a great addition to our team. 
    -> introduction_request_response
* Don't worry about it. The purpose of this interview is mostly to get to know you as a purpose to determine if you're a good fit for our team. 
    -> ask_about_the_interview_demo
    
    
=== ask_about_the_interview_demo ===
Great. Before i start. Have you by any chance player the dialog interview i've linked on my portfolio website that i linked to in my application ?
    * No, we get so many applications that i unfortunately didn't have the time to check it out, but if you think it is relevant you can tell me about it during a later part of this interview.
        -> response_to_interviewer_not_realizing_they_are_in_a_dialog
    * Uh... are you talking about this ? The dialog im clicking through right now ?
        -> response_to_interviewer_realizing_they_are_in_a_dialog
    
    
=== response_to_interviewer_realizing_they_are_in_a_dialog ===
That is an incredibly attentive observation. 

=== response_to_interviewer_not_realizing_they_are_in_a_dialog ===
Maybe if we have some time left in the end. It's not essential.
-> introduction

=== response_to_first_silence===
Alright then. I hoped you had some questions prepared for me, but that's okay. 
I'll just introduce myself then.
-> introduction


    You pull the torch free. Shadows leap across the walls.
    -> relocation_answer
    
=== introduction_request_response ===
Yes no problem.

=== introduction===
My name's Niklas. I'm from cologne , etc. etc. 
So do i just repeat everything in my CV aswell ... ? Or did you have time to read beforehand ?
* Yeah, i've read your CV, you can skip over the defaults.
    -> follow_cv_summary
* While i have read your CV, it would be great if you could freshen up my memory by repeating the key points in your own words. We get a lot of applicants and sometimes we mix things up.
    -> cv_summary
    

=== cv_summary ===
Ok.
-> follow_cv_summary

=== skip_cv_summary ===
Cool.

=== follow_cv_summary
Why am I a great fit:
I believe bla bla bla bl abl abla bla bla bla.
Do you to this point have any questions already ? If not i would continue.
    * Ask a question: So you have no professional experience at all ?
        -> no_experience_answer
    * Ask a question: How do you feel about relocating to Dublin in the event that we would decide on you ?
        -> relocation_answer
    * Ask a question: Is that a hilt, sticking out of your backpack ?
    * [Shake your head]
        -> no_questions_answer
    * No question's so far, please continue.
        -> no_questions_answer


=== no_experience_answer ===
Well, what can i say. Everyone has to start somewhere right ?

=== relocation_answer ===
Yes, i understand the risk etc. bla. 

=== no_questions_answer ===
-> END


=== final_room ===
Both paths converge at a vast underground door, half-open.

Beyond it: silence. And somehow, sunlight.

+ [Step through]
    ~ courage += 1
    You walk into the light.
    -> ending
+ [Turn back #default:2]
    You hesitate too long. The door groans shut behind you, pushing you forward.
    -> ending

=== ending ===
{
- courage >= 3:
    You emerge into an open meadow, blinking in the sun. You crossed the dungeon on your own terms.
- courage >= 1:
    You stumble out into daylight. Shaken, but through.
- else:
    The dungeon carried you to the other side. You're not sure you made a single real choice.
}

The wind is warm out here.

{ has_torch:
    You drop the torch in the grass. You don't need it anymore.
}

-> END
