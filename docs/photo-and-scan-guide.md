# Photo and document scanning

[Application README](../README.md) · [Requirements](../PRD.md)

## Current behavior

The application offers Aadhaar and passport **specimen** choices. It does not activate the camera, upload a photo, perform OCR, authenticate a real document or compare a selfie. Selecting a specimen demonstrates the later review/consent screen only. Screenshots below show the actual demo; the capture diagram describes planned behavior.

![Actual document-choice screen](screenshots/guest-document-choice.jpg)

## Planned photo/scan experience

![Planned passport photo and scan sequence](../assets/photo-scan-flow.svg)

1. Scan the hotel's QR and verify the displayed property and stay context.
2. Choose Aadhaar or passport. Aadhaar uses the approved credential route, not a generic photograph treated as authentication.
3. For passport capture, explain processing and request camera permission only when the guest taps the camera action. Show a page frame, lighting/glare guidance and manual capture. Offer assistance if permission is denied or the device is unsupported.
4. Review the photo locally where supported: retake blurred, cropped or reflective images. Explain any processing recipient before remote upload. Do not silently upload on screen entry.
5. Extract and review permitted fields, preserving their source and confidence. A photo/OCR result remains captured evidence, not verified identity. Label separately collected addresses guest-declared.
6. Complete the approved authenticity/manual-check route and separate presenter comparison. Optional extra fields follow their own sharing decision.
7. Show a hotel-specific result and receipt. Reception gets the approved summary, not a routine document-image attachment.

## Photo boundaries

| Image | Purpose | Handling requirement |
|---|---|---|
| Hotel QR | Open an expiring stay session | Contains no document image; does not prove identity |
| Passport page photo | Capture evidence under the approved route | Restrict access; apply approved transient-input retention |
| Aadhaar credential/QR | Approved credential verification | Do not turn a photo or last-four suffix into proof |
| Presenter image | Controlled comparison where the route requires it | No default selfie collection or biometric database |
| Documentation screenshot | Explain the product | Fictional identities only; never real guest documents |

## Acceptance checklist before camera release

- Camera starts only after the guest action; tracks stop on leaving capture.
- Permission denial, interruption, blur, glare, rotation and low-light have recovery paths.
- Retake clears the superseded transient image according to policy.
- Upload destinations, purpose, permitted fields and retention are explained before transfer.
- Unsupported evidence and failed checks never become verified through a generic override.
- Raw images are absent from normal PMS summaries, logs and notification previews.
- Real provider, security, retention, device and accessibility checks are completed before live use.

## Actual passport review screen

![Passport specimen review and consent screen](screenshots/passport-review.jpg)

This screen shows fictional name/address, masked reference and an honest manual-check demo label. Its Confirm contact action is simulated; it is not OTP verification.
