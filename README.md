# Human-machine interraction lab1

NOTE : Project considered simulational, which means it isnt production-ready
some functionality might be ommited or simulated.

## Stack
- Framework: SvelteKit
- Editor: Neovim
- Database: PostgreSQL

# TODO

## Server

- [ ] penalty for holding a borrowed book for too long
- [ ] penalty for ordering/booking a book, but not actually taking them

### owner role
- [ ] dashboard (full access)
- [ ] add/remove users (and librarians)
- [ ] add/remove books
- [ ] view orders

### librarian role
- [ ] dashboard (limited access)
- [ ] add/remove users
- [ ] add/remove books
- [ ] view orders

### user role (registered)
- [ ] view books (main page)
- [ ] (pre)order books
- [ ] talk to librarians (support)
- [ ] buy books
- [ ] search/filter books online

### premium user role
- [ ] lower cost books
- [ ] borrow books offline
- [ ] less penalty time
- [ ] longer booking term

### unregistered user (visitor)
- [ ] register/login
- [ ] view books page

## Pages

### main page
- [ ] header
- [ ] search bar
- [ ] theme switch
- [ ] bar with a new books in stock
- [ ] bar with an upcoming releases (pre-order)
- [ ] footer
- [ ] side-bar with navigation
- [ ] logo in the header (title)

### dashboard
- [ ] sidebar with different navigation
- [ ] available contacts page (for modification)
- [ ] users view page
- [ ] books view page
- [ ] orders view page

### forms
NOTE : forms are mostly popups
- [ ] login form
- [ ] register form
- [ ] buy book form
- [ ] change user account credentials form

- dashboard forms
- [ ] add/modify/remove user
- [ ] add/modify/remove book
- [ ] add/modify/remove/close order

NOTE : closing order means completing it and not removing from database

### book view (read) page
- [ ] simple (pdf-style) file with pages that is being stored in db as plain text
- [ ] small interraction buttons:
    - [ ] next page
    - [ ] previous page
    - [ ] progress bar next to the page
  
NOTE: should remember the position where user left off

### colors
- background #F4F1E1
- foreground (sidebar, header etc) #2C353F
- text on dark #E2E8F0
- text on light #1E293B
  
- error/action alert button #D97777
- button background #E2DCC8
- button border #A39B82
