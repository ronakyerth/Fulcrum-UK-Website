---
name: Temporary server ports
description: Avoid leaving temporary startup-test port mappings in publishing configuration.
---

Starting a temporary production server on an alternate port can automatically add a port mapping to `.replit`. Automatic checkpoints may capture this temporary change before cleanup.

**Why:** A local startup check should not leave an extra exposed port or unintentionally alter the application's publishing configuration.

**How to apply:** Capture the original port configuration before starting alternate-port servers, stop test servers, and remove only mappings introduced by the check. Use schema-validated `.replit` replacement rather than direct edits. Do not assume the latest Git checkpoint still represents the pre-test configuration.
