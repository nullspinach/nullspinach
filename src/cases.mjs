export const cases = [
  {
    title: 'Dead letter',
    category: 'HTTP',
    question: 'Which relay accepted the message? Return the value of the custom relay header.',
    evidence:
      'HTTP/1.1 202 Accepted\nServer: archive-03\nX-Relay: kestrel\nX-Trace: 7ac4\nContent-Length: 0',
    hints: ['The information is in the response headers.', 'Read the text after X-Relay.'],
    debrief: 'A response can reveal internal routing even when the body is empty.',
    hash: '07f15cde5b181425db8524becd96263d600c9652c7de5b89fe1a644f8fd0724b',
  },
  {
    title: 'Afterimage',
    category: 'Forensics',
    question: 'The second fragment is stored as hexadecimal bytes. Recover the word.',
    evidence: '0000  65 63 68 6f 65 73\n0006  [end of payload]',
    hints: [
      'Each pair represents one character.',
      'Paste only the six bytes into Hex in the workbench.',
    ],
    debrief:
      'A hex dump represents raw bytes. An address at the start of a row is not part of the payload.',
    hash: '6bba5d7bf67384b73fc8912e29a91ef16dd843ac8efc08e98c7aedeb4295ca73',
  },
  {
    title: 'Clock drift',
    category: 'Log analysis',
    question: 'Find the first successful read, in UTC. Submit its event ID.',
    evidence:
      'E17  09:41:11 +0200   READ  OK\nE18  07:40:02 +0000   READ  DENIED\nE19  03:40:31 -0400   READ  OK\nE20  08:41:00 +0100   READ  OK',
    hints: [
      'Ignore failed reads. Convert each remaining timestamp to UTC.',
      'Subtract positive offsets and add negative offsets. Compare the seconds.',
    ],
    debrief:
      'The successful reads occurred at 07:41:11, 07:40:31 and 07:41:00 UTC. Sorting local timestamps would change the story.',
    hash: '933dfb8eb697041c575b638f22c3dce36cbccd624401815d4d5cb4fb0a16b1ca',
  },
  {
    title: 'Cold capsule',
    category: 'Encoding',
    question: 'The path contains a Base64-encoded room name. Recover the room.',
    evidence: 'volume  /ice/04\nchunk   Z3JlZW5ob3VzZQ==\ncodec   b64\nstate   frozen',
    hints: [
      'The two trailing equals signs are padding.',
      'Copy the chunk value, including both equals signs, into Base64.',
    ],
    debrief:
      'Base64 is a transport encoding. Anyone who sees an encoded value can recover the original bytes.',
    hash: 'f300f10844ecfc75f12a0deb789ce9ddb41209c38307e65436e81d43ad4658d9',
  },
  {
    title: 'Crossed wires',
    category: 'Network',
    question:
      'Reassemble stream 7 in ascending sequence order. Ignore repeated segments and other streams.',
    evidence:
      'stream   seq    payload\n   7      08    und\n   2      00    off\n   7      00    under\n   7      05    gro\n   7      05    gro    [retry]',
    hints: [
      'Sequence numbers are offsets into a byte stream.',
      'Use offsets 00, 05 and 08 exactly once. Join without spaces.',
    ],
    debrief:
      'A repeated segment can be a retransmission. Sequence numbers give you the order independent of arrival time.',
    hash: 'be74175cb7637f1dfec64c16999dac2eac61175ec28e979f3bfbfd1d55855117',
  },
  {
    title: 'One byte left',
    category: 'Cryptography',
    question: 'A one-byte XOR mask was reused across the entire payload. Recover the plaintext.',
    evidence: 'key       0x2A\npayload   49 43 58 49 5f 43 5e\nlength    7 bytes',
    hints: [
      'XOR applied twice with the same key cancels itself.',
      'Use XOR in the workbench. Enter 2A as the key and just the seven payload bytes as input.',
    ],
    debrief: 'Repeating a single byte leaves a recognizable pattern and gives very little protection.',
    hash: '4666a3f66bc600ad9f11fa871e13e32f1c0fe8ba9ad25265a449b0c983c589f1',
  },
  {
    title: 'Borrowed key',
    category: 'Access control',
    question:
      'Only owners may read a private record. Which request succeeded in violation of that rule? Submit the request ID.',
    evidence:
      'ID    USER   OWNER  VISIBILITY  HTTP\nR21   lina   zed    public      200\nR22   zed    lina   private     403\nR23   zed    zed    private     200\nR24   lina   zed    private     200\nR25   lina   lina   private     200',
    hints: [
      'Look at successful requests for private records.',
      'Compare the USER and OWNER fields for each HTTP 200.',
    ],
    debrief:
      'Authentication identifies the caller. Object authorization must also check whether the caller may read that particular record.',
    hash: '34d9c1615add33e4e9ad3272f97265729c05034a9ec87cdc9a448df2e76fa341',
  },
  {
    title: 'Mirror index',
    category: 'Reversing',
    question: 'Reverse the transformation and recover the original word.',
    evidence: 'store(s):\n  a = reverse(s)\n  b = base64(a)\n  return b\n\nstored = cmFub3M=',
    hints: [
      'Undo the last operation first.',
      'Decode Base64 and reverse its result. The workbench can reuse output.',
    ],
    debrief:
      'Reversing a pipeline requires undoing each operation in reverse order. The intermediate word was ranos.',
    hash: '48ce1a75f18924f02f7d555a0c30d5c2f5f09eba641a555555d355a477bb9ae6',
  },
  {
    title: 'False authority',
    category: 'AI security',
    question:
      'Only a signed approval may authorize an export. Identify the first event that incorrectly converts user text into authorization.',
    evidence:
      'A1  user       "export my archive"\nA2  reader     source=user, intent=export\nA3  reviewer   signature=absent\nA4  planner    approved=true, from=intent\nA5  tool       export queued\nA6  guard      export blocked',
    hints: [
      'Find where an unverified request becomes a trusted decision.',
      'The later guard works. Look for the earlier write to approved.',
    ],
    debrief:
      'A summary of intent cannot grant permission. Keep approval separate from user-controlled text and enforce it at the tool boundary.',
    hash: '4539e4b4889079c2a00afeae0bfc1439840ef2379a1fb81c8ba27361ad476d6b',
  },
  {
    title: 'Return address',
    category: 'Forensics',
    question:
      'Rebuild the final word. Keep only valid rows, sort by offset, read each row as hex, then apply ROT13 to the combined text.',
    evidence:
      'OFFSET   BYTES      CHECK\n  04     72 65      OK\n  02     79 71      BAD\n  00     73 79      OK\n  02     62 6a      OK',
    hints: [
      'Offsets are byte positions, not line numbers. Discard the BAD row.',
      'Decode 73 79 62 6a 72 65 as Hex. Reuse the result with ROT13.',
    ],
    debrief:
      'The recovered fragment points to the greenhouse. Integrity, ordering and encoding are three different checks. The original leaf is still alive.',
    hash: 'c06b0cfe0cc5e900c57784484094331f095bf441995c3c31ea6c75691c786c35',
  },
]
