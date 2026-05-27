import {LoaderService} from './loader.service';

describe('loader service', ()=>{
  let loaderService:LoaderService;
  beforeEach( ()=>{
    loaderService=new LoaderService();
  })

  it("should emit true value for showing loader", ()=>{
 loaderService.isShowed$.subscribe(value=>{
  expect(value).toBe(true);
})
loaderService.show();
  })

  it("should emit false value for showing loader", ()=>{
  loaderService.isShowed$.subscribe(value=>{
  expect(value).toBe(false);
})
loaderService.hide();
  })

})
