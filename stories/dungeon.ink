// Functions the page provides (see dialog.js). Example use inside a choice: ~ unlock("page-key")
// (only pages marked locked:true in site.js can be unlocked; none are at the moment).
EXTERNAL unlock(page)

VAR courage = 0
VAR has_torch = false

// Choice tags: "#default" auto-selects that choice after 5 seconds; "#default:3" after 3.
-> start

=== start ===
You stand at the entrance to a crumbling dungeon.

A cold wind hisses from inside. Something stirs in the dark.

+ [Steel yourself and enter]
    ~ courage += 1
    You clench your fists and step into the darkness.
    -> first_chamber
+ [Hesitate at the threshold #default]
    You freeze. Your legs carry you forward almost by reflex.
    -> corridor

=== first_chamber ===
The air is damp. Water drips somewhere ahead.

A torch flickers in a wall bracket. Deeper in, you hear a low growl.

+ [Grab the torch]
    ~ has_torch = true
    You pull the torch free. Shadows leap across the walls.
    -> corridor
+ [Rush toward the growl]
    ~ courage += 1
    You charge blindly into the dark.
    -> corridor
+ [Stand still, listening #default:3]
    You hold your breath. The growl fades. Was it just the wind?
    -> corridor

=== corridor ===
{ has_torch:
    Your torch reveals an ancient hallway lined with cracked murals.
- else:
    You feel your way along the cold stone walls.
}

A fork in the passage. Left, the air feels warmer. Right, a faint glow.

+ [Go left, toward warmth]
    -> left_path
+ [Go right, toward the glow #default:4]
    You follow the strange light.
    -> right_path

=== left_path ===
The passage opens into a small chamber. An old campfire, long dead.

Someone was here before you.

Scratched into the wall: [i]"DON'T TRUST THE LIGHT."[/i]

{ has_torch:
    Your torch crackles. You eye it nervously.
}

-> final_room

=== right_path ===
The glow comes from luminous mushrooms clinging to the ceiling.

Beautiful. Alien.

{ courage >= 2:
    You feel brave enough to pick one. It pulses warmly in your hand.
- else:
    You admire them from a distance and move on.
}

-> final_room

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
